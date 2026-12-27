// Generated from ui/desk-web/shell_runtime_js/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "./ui-locale.js"
import * as deskImport1 from "./workspace-frame.js"
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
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
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP36vectie14moondesk_2dweb6bridge7missing = _M0FP36vectie14moondesk_2dweb6bridge6global("undefined");
const _p = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
var _M0FP36vectie14moondesk_2dweb6bridge11null__value = _p;
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0MPC16string6String21clamped__view_2einner(self, start, end) {
  const len = self.length;
  let lo;
  if (start <= 0) {
    lo = 0;
  } else {
    if (start >= len) {
      lo = len;
    } else {
      let _tmp;
      const _p$2 = self.charCodeAt(start);
      if (_p$2 >= 56320 && _p$2 <= 57343) {
        const _p$3 = self.charCodeAt(start - 1 | 0);
        _tmp = _p$3 >= 55296 && _p$3 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        lo = start + 1 | 0;
      } else {
        lo = start;
      }
    }
  }
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _e = _Some;
    if (_e <= 0) {
      hi = 0;
    } else {
      if (_e >= len) {
        hi = len;
      } else {
        let _tmp;
        const _p$2 = self.charCodeAt(_e);
        if (_p$2 >= 56320 && _p$2 <= 57343) {
          const _p$3 = self.charCodeAt(_e - 1 | 0);
          _tmp = _p$3 >= 55296 && _p$3 <= 56319;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          hi = _e - 1 | 0;
        } else {
          hi = _e;
        }
      }
    }
  }
  return lo >= hi ? new _M0TPC16string10StringView(self, lo, lo) : new _M0TPC16string10StringView(self, lo, hi);
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  _M0IPB13StringBuilderPB6Logger11write__view(self, _M0MPC16string6String21clamped__view_2einner(value, start, start + len | 0));
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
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
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0MPC16string6String8find__by(self, pred) {
  const _p$2 = new _M0TPC16string10StringView(self, 0, self.length);
  const _p$3 = _p$2.str;
  const _p$4 = _p$2.start;
  const _p$5 = _p$2.end;
  let _tmp = _p$4;
  let _tmp$2 = 0;
  while (true) {
    const _p$6 = _tmp;
    const _p$7 = _tmp$2;
    if (_p$6 < _p$5) {
      let _p$8;
      let _p$9;
      _L: {
        const _p$10 = _p$3.charCodeAt(_p$6);
        if (_p$10 >= 55296 && _p$10 <= 56319 && (_p$6 + 1 | 0) < _p$5) {
          const _p$11 = _p$3.charCodeAt(_p$6 + 1 | 0);
          if (_p$11 >= 56320 && _p$11 <= 57343) {
            const _tmp$3 = _p$6 + 2 | 0;
            const _p$12 = (((Math.imul(_p$10 - 55296 | 0, 1024) | 0) + _p$11 | 0) - 56320 | 0) + 65536 | 0;
            _p$8 = _tmp$3;
            _p$9 = _p$12;
            break _L;
          } else {
            const _tmp$3 = _p$6 + 1 | 0;
            const _p$12 = _p$10;
            _p$8 = _tmp$3;
            _p$9 = _p$12;
            break _L;
          }
        } else {
          const _tmp$3 = _p$6 + 1 | 0;
          const _p$11 = _p$10;
          _p$8 = _tmp$3;
          _p$9 = _p$11;
          break _L;
        }
      }
      if (pred(_p$9)) {
        return _p$7;
      }
      _tmp = _p$8;
      const _p$10 = _p$9;
      _tmp$2 = _p$7 + (_p$10 <= 65535 ? 1 : 2) | 0;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0MPC14char4Char20is__ascii__uppercase(self) {
  return self >= 65 && self <= 90;
}
function _M0MPC16string6String9to__lower(self) {
  const _bind = _M0MPC16string6String8find__by(self, (c) => _M0MPC14char4Char20is__ascii__uppercase(c));
  if (_bind === undefined) {
    return self;
  } else {
    const _Some = _bind;
    const _idx = _Some;
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(self.length);
    const head = new _M0TPC16string10StringView(self, 0, _idx);
    _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, head.str, head.start, _idx);
    const _bind_end = self.length;
    let _tmp = _idx;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind_end) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$2 = self.charCodeAt(_string_index);
          if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind_end) {
            const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
            if (_bind$3 >= 56320 && _bind$3 <= 57343) {
              const _tmp$2 = _string_index + 2 | 0;
              const _p$2 = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p$2;
              break _L;
            } else {
              const _tmp$2 = _string_index + 1 | 0;
              const _p$2 = _bind$2;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p$2;
              break _L;
            }
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p$2 = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p$2;
            break _L;
          }
        }
        if (_M0MPC14char4Char20is__ascii__uppercase(_decoded_char)) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char + 32 | 0);
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    return buf.val;
  }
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
function _M0FP36vectie14moondesk_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7present(_M0FP36vectie14moondesk_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moondesk_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moondesk_2dweb6bridge7missing;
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
function _M0FP36vectie14moondesk_2dweb6bridge8or__else(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge7present(item) ? item : f();
}
function _M0FP36vectie14moondesk_2dweb6bridge9and__then(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(item) ? f() : item;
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
function _M0FP36vectie14moondesk_2dweb6bridge4kind(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(item) ? "string" : _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(item) ? "boolean" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(item) ? "number" : _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) ? "undefined" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol(item) ? "symbol" : _M0FP36vectie14moondesk_2dweb6bridge7present(_M0FP36vectie14moondesk_2dweb6bridge3get(item, "call")) ? "function" : "object";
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
function _M0FP36vectie14moondesk_2dweb20workspace__observers14in__transcript(target) {
  const element = _M0FP36vectie14moondesk_2dweb6bridge7present(_M0FP36vectie14moondesk_2dweb6bridge3get(target, "closest")) ? target : _M0FP36vectie14moondesk_2dweb6bridge3get(target, "parentElement");
  const _p$2 = ".mooncode-transcript-list";
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge10method__if(element, "closest", [_p$2]));
}
function _M0FP36vectie14moondesk_2dweb20workspace__observers16transcript__only(records) {
  const size = _M0FP36vectie14moondesk_2dweb6bridge3get(records, "length");
  if (!_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(size)) {
    return false;
  }
  const count = size;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < count) {
      if (!_M0FP36vectie14moondesk_2dweb20workspace__observers14in__transcript(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(records, i), "target"))) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return count > 0;
}
function _M0FP36vectie14moondesk_2dweb20workspace__observers19outside__transcript(callback) {
  const _p$2 = (records) => {
    if (_M0FP36vectie14moondesk_2dweb20workspace__observers16transcript__only(records)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    return _M0FP36vectie14moondesk_2dweb6bridge6invoke(callback, []);
  };
  return _p$2;
}
function _M0FP36vectie14moondesk_2dweb18shell__runtime__js10initialize(bindings) {
  const v_install_moon_desk_shell_startup = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_workspace_editor_split_bounds = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_workspace_editor_split_ratio = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_set_workspace_editor_split = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_sync_workspace_editor_splitter = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_source_editor_parts = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_set_text_content = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_source_editor_matches = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_sync_source_editor_chrome = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_select_source_editor_match = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_indent_source_editor_selection = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_install_workspace_editor_interactions = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_source_editor_runtime_loading = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_load_source_editor_runtime = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_mooncode_markdown_runtime_loading = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_load_moon_code_markdown_runtime = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_wiki_docx_runtime_loading = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_load_wiki_docx_runtime = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_wiki_pptx_runtime_loading = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_load_wiki_pptx_runtime = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_mooncode_transcript = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_mooncode_transcript_key = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_mooncode_transcript_scope = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_mooncode_stick_to_bottom = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_mooncode_scroll_frame = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_mooncode_scroll_distance = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_mooncode_scroll_transcript_to_bottom = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = () => {
    const v_click_when_ready = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "__moondeskShellStartupInstalled"))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "__moondeskShellStartupInstalled", true);
    const v_command_palette = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge11null__value);
    const v_command_palette_return_focus = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge11null__value);
    const _p$3 = (v_element) => {
      const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [v_element]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$4, () => {
        const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_element, "isConnected"));
        return _p$5;
      }))) {
        return false;
      }
      const v_rect = _M0FP36vectie14moondesk_2dweb6bridge4call(v_element, "getBoundingClientRect", []);
      const v_style = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("getComputedStyle"), [v_element]);
      const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "width"), 0, ">");
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$5, () => {
        const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "height"), 0, ">");
        return _p$6;
      }), () => {
        const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_style, "display");
        const _p$6 = "none";
        const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp, _p$6);
        return _p$7;
      }), () => {
        const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_style, "visibility");
        const _p$6 = "hidden";
        const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp, _p$6);
        return _p$7;
      }), () => {
        const _p$6 = "aria-hidden";
        const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(v_element, "getAttribute", [_p$6]);
        const _p$7 = "true";
        const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp, _p$7);
        return _p$8;
      }), () => {
        const _p$6 = ":disabled";
        const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_element, "matches", [_p$6]));
        return _p$7;
      });
    };
    const v_is_visible_control = _p$3;
    const _p$4 = (v_element) => _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLInputElement"), "prototype"), "isPrototypeOf", [v_element]), () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLTextAreaElement"), "prototype"), "isPrototypeOf", [v_element])), () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLSelectElement"), "prototype"), "isPrototypeOf", [v_element])), () => _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [v_element]), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_element, "isContentEditable")));
    const v_is_editable_target = _p$4;
    const _p$5 = (arg_0) => {
      const v_fallback = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      const v_focused = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "activeElement");
      const v_candidate = _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_is_visible_control, [v_focused])) ? v_focused : v_fallback;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_is_visible_control, [v_candidate]))) {
        v_command_palette_return_focus.val = v_candidate;
        v_command_palette_return_focus.val;
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_remember_command_palette_trigger = _p$5;
    const _p$6 = (v_panel) => {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
      const _p$7 = "a[href], button, input, textarea, select, [tabindex]:not([tabindex=\"-1\"])";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_panel, "querySelectorAll", [_p$7])])])), "filter", [v_is_visible_control]);
    };
    const v_command_palette_focusables = _p$6;
    const _p$7 = (v_panel) => {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
      const _p$8 = ".palette-command";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_panel, "querySelectorAll", [_p$8])])])), "filter", [v_is_visible_control]);
    };
    const v_command_palette_commands = _p$7;
    const _p$8 = () => {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$9 = "[data-testid=\"command-palette-panel\"]";
      const v_next = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$9]);
      const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_next, v_command_palette.val);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$10)) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const v_previous = v_command_palette.val;
      v_command_palette.val = _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [v_next])) ? v_next : _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      v_command_palette.val;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_command_palette.val)) {
        const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_command_palette_return_focus.val);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$11)) {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_remember_command_palette_trigger, []);
        }
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("requestAnimationFrame");
        const _p$12 = () => {
          const _tmp$3 = v_command_palette.val;
          const _p$13 = "[data-testid=\"command-palette-input\"]";
          const v_input = _M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$3, "querySelector", [_p$13]);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_is_visible_control, [v_input]))) {
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_input, "focus", []);
          }
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$12]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_previous)) {
        let v_restore;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_is_visible_control, [v_command_palette_return_focus.val]))) {
          v_restore = v_command_palette_return_focus.val;
        } else {
          const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
          const _p$11 = "[data-testid=\"command-palette-toggle\"], [data-testid=\"primary-nav-summary\"]";
          v_restore = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "querySelectorAll", [_p$11])])])), "find", [v_is_visible_control]);
        }
        v_command_palette_return_focus.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
        v_command_palette_return_focus.val;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [v_restore]))) {
          const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("requestAnimationFrame");
          const _p$11 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_restore, "focus", []);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$11]);
        }
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_sync_command_palette_focus = _p$8;
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("MutationObserver"), [_M0FP36vectie14moondesk_2dweb20workspace__observers19outside__transcript(v_sync_command_palette_focus)]), "observe", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "documentElement"), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "childList", _1: true }, { _0: "subtree", _1: true }], 2))]);
    const _p$9 = (v_test_id, arg_1, arg_2) => {
      const v_attempt = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => 0);
      const v_clicked = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_2, () => false);
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = "[data-testid=\"pack-product-card\"], [data-testid=\"desk-workspace-row\"]";
      const v_loaded = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$10]);
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "body"), "textContent");
      const _p$11 = "No domain packs are installed";
      const v_empty = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$2, "includes", [_p$11]), () => {
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "body"), "textContent");
        const _p$12 = "No MoonBooks in this workspace";
        return _M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$3, "includes", [_p$12]);
      });
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(v_loaded, () => _M0FP36vectie14moondesk_2dweb6bridge9and__then(v_empty, () => {
        const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_attempt, 3, ">");
        return _p$12;
      })))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$12 = `[data-testid=\"${_M0FP36vectie14moondesk_2dweb6bridge4text(v_test_id)}\"]`;
      const v_button = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "querySelector", [_p$12]);
      const v_next_clicked = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(v_clicked);
      const _p$13 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_clicked);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$13, () => v_button), () => {
        const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge4kind(_M0FP36vectie14moondesk_2dweb6bridge3get(v_button, "click"));
        const _p$15 = "function";
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_p$14, _p$15);
        return _p$16;
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_button, "click", []);
        v_next_clicked.val = true;
        v_next_clicked.val;
      }
      const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_attempt, 30, "<");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$14)) {
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("setTimeout");
        const _p$15 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_click_when_ready.val, [v_test_id, _M0FP36vectie14moondesk_2dweb6bridge3add(v_attempt, 1), v_next_clicked.val]);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$15, 300]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    v_click_when_ready.val = _p$9;
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$10 = "click";
    const _p$11 = (v_event) => {
      let v_trigger;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("Element"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]))) {
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
        const _p$12 = "[data-testid=\"command-palette-toggle\"]";
        v_trigger = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "closest", [_p$12]);
      } else {
        v_trigger = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_trigger)) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_remember_command_palette_trigger, [v_trigger]);
      }
      let v_compact_destination;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("Element"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]))) {
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
        const _p$12 = "[data-testid^=\"compact-mode-\"]";
        v_compact_destination = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "closest", [_p$12]);
      } else {
        v_compact_destination = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      }
      const _p$12 = "details.primary-nav-compact";
      const v_compact_navigation = _M0FP36vectie14moondesk_2dweb6bridge10method__if(v_compact_destination, "closest", [_p$12]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [v_compact_destination]), () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLDetailsElement"), "prototype"), "isPrototypeOf", [v_compact_navigation])), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_compact_navigation, "open")))) {
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_compact_navigation, "open", false);
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("requestAnimationFrame");
        const _p$13 = () => {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
          const _p$14 = "[data-testid=\"primary-nav-summary\"]";
          const v_summary = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "querySelector", [_p$14]);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_is_visible_control, [v_summary]))) {
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_summary, "focus", []);
          }
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$13]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "addEventListener", [_p$10, _p$11, true]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("setTimeout");
    const _p$12 = () => {
      const _tmp$3 = v_click_when_ready.val;
      const _p$13 = "pack-home-refresh";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$13]);
    };
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$12, 150]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$13 = "keydown";
    const _p$14 = (v_event) => {
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key"));
      let palette_key;
      switch (_bind) {
        case "Tab": {
          palette_key = true;
          break;
        }
        case "Enter": {
          palette_key = true;
          break;
        }
        case "ArrowUp": {
          palette_key = true;
          break;
        }
        case "ArrowDown": {
          palette_key = true;
          break;
        }
        case "Escape": {
          palette_key = true;
          break;
        }
        default: {
          palette_key = false;
        }
      }
      if (!palette_key && (!_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "metaKey")) && !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "ctrlKey")))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const v_target = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$15 = "[data-testid=\"command-palette-panel\"]";
      const v_palette = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "querySelector", [_p$15]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [v_palette]), () => {
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
        const _p$16 = "Tab";
        const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$5, _p$16);
        return _p$17;
      }))) {
        const v_focusables = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_command_palette_focusables, [v_palette]);
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_focusables, "length"), 0);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$16)) {
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        }
        const v_first = _M0FP36vectie14moondesk_2dweb6bridge3get(v_focusables, _M0FP36vectie14moondesk_2dweb6bridge4text(0));
        const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_focusables, "length")) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
        const v_last = _M0FP36vectie14moondesk_2dweb6bridge3get(v_focusables, _M0FP36vectie14moondesk_2dweb6bridge4text(_p$17));
        const v_focused = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "activeElement");
        const _p$18 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_palette, "contains", [v_focused]));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$18, () => {
          const _p$19 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "shiftKey"));
          return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$19, () => {
            const _p$20 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_focused, v_last);
            return _p$20;
          });
        }), () => _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "shiftKey"), () => {
          const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_focused, v_first);
          return _p$19;
        })))) {
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "shiftKey")) ? v_last : v_first, "focus", []);
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [v_palette]), () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")])), () => {
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target"), "dataset"), "testid");
        const _p$16 = "command-palette-input";
        const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$5, _p$16);
        return _p$17;
      }))) {
        const v_commands = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_command_palette_commands, [v_palette]);
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
        const _p$16 = "Enter";
        const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$5, _p$16);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$17, () => {
          const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_commands, "length"), 0, ">");
          return _p$18;
        }))) {
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "stopPropagation", []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_commands, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "click", []);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        }
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
        const _p$18 = "ArrowDown";
        const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$6, _p$18);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$19, () => {
          const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
          const _p$20 = "ArrowUp";
          const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$7, _p$20);
          return _p$21;
        }), () => {
          const _p$20 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_commands, "length"), 0, ">");
          return _p$20;
        }))) {
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
          let _tmp$7;
          const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
          const _p$20 = "ArrowDown";
          const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$8, _p$20);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$21)) {
            _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_commands, _M0FP36vectie14moondesk_2dweb6bridge4text(0));
          } else {
            const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_commands, "length")) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
            _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_commands, _M0FP36vectie14moondesk_2dweb6bridge4text(_p$22));
          }
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "focus", []);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        }
      }
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
      const _p$16 = "Escape";
      const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$5, _p$16);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$17)) {
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [v_palette]))) {
          const _p$18 = "[data-testid=\"command-palette-close\"]";
          const v_close = _M0FP36vectie14moondesk_2dweb6bridge4call(v_palette, "querySelector", [_p$18]);
          const _p$19 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [v_close]));
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$19)) {
            return _M0FP36vectie14moondesk_2dweb6bridge7missing;
          }
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "stopPropagation", []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_close, "click", []);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        }
        const v_focused = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "activeElement");
        let v_disclosure;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("Element"), "prototype"), "isPrototypeOf", [v_focused]))) {
          const _p$18 = "details[open]";
          v_disclosure = _M0FP36vectie14moondesk_2dweb6bridge4call(v_focused, "closest", [_p$18]);
        } else {
          v_disclosure = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
        }
        const _p$18 = ":scope > summary";
        const v_summary = _M0FP36vectie14moondesk_2dweb6bridge10method__if(v_disclosure, "querySelector", [_p$18]);
        const _p$19 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_disclosure);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$19, () => {
          const _p$20 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_summary);
          return _p$20;
        }))) {
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        }
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "stopPropagation", []);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_disclosure, "open", false);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_summary, "focus", []);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _p$18 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "metaKey"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "ctrlKey")));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$18, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "shiftKey")))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_is_editable_target, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _p$19 = "mode-desk";
      const _tmp$6 = { _0: "1", _1: _p$19 };
      const _p$20 = "mode-wiki";
      const _tmp$7 = { _0: "2", _1: _p$20 };
      const _p$21 = "mode-code";
      const _tmp$8 = { _0: "3", _1: _p$21 };
      const _p$22 = "mode-flow";
      const _tmp$9 = { _0: "4", _1: _p$22 };
      const _p$23 = "mode-packs";
      const _tmp$10 = { _0: "5", _1: _p$23 };
      const _p$24 = "command-palette-toggle";
      v_target.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, { _0: "k", _1: _p$24 }], 6)), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key"), () => {
        const _p$25 = "";
        return _p$25;
      })]), "toLowerCase", [])));
      const _p$25 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_target.val);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$25)) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$26 = `[data-testid=\"${_M0FP36vectie14moondesk_2dweb6bridge4text(v_target.val)}\"]`;
      const v_button = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "querySelector", [_p$26]);
      const _p$27 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_button);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$27, () => {
        const _p$28 = _M0FP36vectie14moondesk_2dweb6bridge4kind(_M0FP36vectie14moondesk_2dweb6bridge3get(v_button, "click"));
        const _p$29 = "function";
        const _p$30 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_p$28, _p$29);
        return _p$30;
      }))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "stopPropagation", []);
      const _tmp$12 = v_target.val;
      const _p$28 = "command-palette-toggle";
      const _p$29 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$12, _p$28);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$29)) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_remember_command_palette_trigger, [v_button]);
      }
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_button, "click", []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "addEventListener", [_p$13, _p$14, true]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_install_moon_desk_shell_startup.val = _p$2;
  const _p$3 = (v_body) => {
    const v_rect = _M0FP36vectie14moondesk_2dweb6bridge4call(v_body, "getBoundingClientRect", []);
    const _p$4 = "[data-action=\"resize-workspace-editors\"]";
    const v_splitter = _M0FP36vectie14moondesk_2dweb6bridge4call(v_body, "querySelector", [_p$4]);
    const v_splitter_width = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge10method__if(v_splitter, "getBoundingClientRect", []), "width"), () => 9);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
    const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "width")) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_splitter_width);
    const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge6number(_p$5) * _M0FP36vectie14moondesk_2dweb6bridge6number(0.36);
    const v_minimum = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "min", [320, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "max", [220, _p$6])]);
    const _tmp$3 = { _0: "rect", _1: v_rect };
    const _tmp$4 = { _0: "minimum", _1: v_minimum };
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
    const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "width")) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_splitter_width);
    const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge6number(_p$7) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_minimum);
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, { _0: "maximum", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "max", [v_minimum, _p$8]) }], 3));
  };
  v_workspace_editor_split_bounds.val = _p$3;
  const _p$4 = (v_body, v_source_width, arg_2) => {
    const v_remember = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_2, () => false);
    const group_8025 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_workspace_editor_split_bounds.val, [v_body]);
    const v_rect = _M0FP36vectie14moondesk_2dweb6bridge3get(group_8025, "rect");
    const v_minimum = _M0FP36vectie14moondesk_2dweb6bridge3get(group_8025, "minimum");
    const v_maximum = _M0FP36vectie14moondesk_2dweb6bridge3get(group_8025, "maximum");
    const v_width = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "min", [v_maximum, _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "max", [v_minimum, v_source_width])]);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_remember, () => {
      const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "width"), 0, ">");
      return _p$5;
    }))) {
      const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_width) / _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "width"));
      v_workspace_editor_split_ratio.val = _p$5;
      v_workspace_editor_split_ratio.val;
    }
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_body, "style");
    const _p$5 = "--workspace-editor-source-width";
    const _p$6 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "round", [v_width]))}px`;
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "setProperty", [_p$5, _p$6]);
    const _p$7 = "[data-action=\"resize-workspace-editors\"]";
    const v_handle = _M0FP36vectie14moondesk_2dweb6bridge4call(v_body, "querySelector", [_p$7]);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [v_handle]), () => {
      const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "width"), 0, ">");
      return _p$8;
    }))) {
      const _p$8 = "aria-valuemin";
      const _p$9 = "25";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_handle, "setAttribute", [_p$8, _p$9]);
      const _p$10 = "aria-valuemax";
      const _p$11 = "75";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_handle, "setAttribute", [_p$10, _p$11]);
      const _p$12 = "aria-valuenow";
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("String");
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
      const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_width) / _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "width"));
      const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge6number(_p$13) * _M0FP36vectie14moondesk_2dweb6bridge6number(100);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_handle, "setAttribute", [_p$12, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "round", [_p$14])])]);
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_set_workspace_editor_split.val = _p$4;
  const _p$5 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$6 = ".mooncode-workspace-editors-body";
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelectorAll", [_p$6]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$2) {
        const item_8688 = _bind$3[_];
        _L: {
          const v_width = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
          const _p$7 = "[data-action=\"resize-workspace-editors\"]";
          const v_handle = _M0FP36vectie14moondesk_2dweb6bridge4call(item_8688, "querySelector", [_p$7]);
          const _p$8 = ".source-editor";
          const v_source = _M0FP36vectie14moondesk_2dweb6bridge4call(item_8688, "querySelector", [_p$8]);
          const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [v_handle]));
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$9, () => {
            const _p$10 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [v_source]));
            return _p$10;
          }))) {
            break _L;
          }
          v_width.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(item_8688, "getBoundingClientRect", []), "width");
          const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_width.val, 0, ">");
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$10)) {
            const v_ratio = _M0FP36vectie14moondesk_2dweb6bridge8or__else(v_workspace_editor_split_ratio.val, () => {
              const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_8688, "dataset"), "codingFocus");
              const _p$11 = "true";
              const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$11);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$12)) {
                return 0.64;
              } else {
                return 0.5;
              }
            });
            const _tmp$3 = v_set_workspace_editor_split.val;
            const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_width.val) * _M0FP36vectie14moondesk_2dweb6bridge6number(v_ratio);
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [item_8688, _p$11]);
          }
          break _L;
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_sync_workspace_editor_splitter.val = _p$5;
  const _p$6 = (v_element) => {
    let v_surface;
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("Element"), "prototype"), "isPrototypeOf", [v_element]))) {
      const _p$7 = ".source-editor";
      v_surface = _M0FP36vectie14moondesk_2dweb6bridge4call(v_element, "closest", [_p$7]);
    } else {
      v_surface = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    }
    const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [v_surface]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
      return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    }
    const _p$8 = "[data-testid=\"source-editor-input\"]";
    const v_editor = _M0FP36vectie14moondesk_2dweb6bridge4call(v_surface, "querySelector", [_p$8]);
    const _p$9 = "[data-testid=\"source-find\"]";
    const v_find = _M0FP36vectie14moondesk_2dweb6bridge4call(v_surface, "querySelector", [_p$9]);
    const _p$10 = "[data-testid=\"source-find-result\"]";
    const v_result = _M0FP36vectie14moondesk_2dweb6bridge4call(v_surface, "querySelector", [_p$10]);
    const _p$11 = "[data-testid=\"source-cursor-position\"]";
    const v_cursor = _M0FP36vectie14moondesk_2dweb6bridge4call(v_surface, "querySelector", [_p$11]);
    const _p$12 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLTextAreaElement"), "prototype"), "isPrototypeOf", [v_editor]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$12)) {
      return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    }
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "surface", _1: v_surface }, { _0: "editor", _1: v_editor }, { _0: "find", _1: v_find }, { _0: "result", _1: v_result }, { _0: "cursor", _1: v_cursor }], 5));
  };
  v_source_editor_parts.val = _p$6;
  const _p$7 = (v_element, v_value) => {
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [v_element]))) {
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "setUiText"), [v_element, v_value]);
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_set_text_content.val = _p$7;
  const _p$8 = (v_parts) => {
    const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLInputElement"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "find")]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$9)) {
      return _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    }
    const v_query = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "find"), "value");
    const _p$10 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_query);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$10)) {
      return _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    }
    const v_haystack = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "value"), "toLocaleLowerCase", []);
    const v_needle = _M0FP36vectie14moondesk_2dweb6bridge4call(v_query, "toLocaleLowerCase", []);
    const v_matches = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    let v_offset = 0;
    while (true) {
      const _tmp = v_offset;
      const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_haystack, "length")) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_needle, "length"));
      const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_tmp, _p$11, "<=");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$12)) {
        const v_start = _M0FP36vectie14moondesk_2dweb6bridge4call(v_haystack, "indexOf", [v_needle, v_offset]);
        const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_start, 0, "<");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$13)) {
          break;
        }
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_matches, "push", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "start", _1: v_start }, { _0: "end", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(v_start, _M0FP36vectie14moondesk_2dweb6bridge3get(v_needle, "length")) }], 2))]);
        v_offset = _M0FP36vectie14moondesk_2dweb6bridge3add(v_start, _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "max", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_needle, "length"), 1]));
        v_offset;
        continue;
      } else {
        break;
      }
    }
    return v_matches;
  };
  v_source_editor_matches.val = _p$8;
  const _p$9 = (v_element) => {
    const v_parts = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_source_editor_parts.val, [v_element]);
    const _p$10 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_parts);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$10)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const v_editor = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor");
    if (_M0FP36vectie14moondesk_2dweb6bridge7present(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "moonSelect"))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const v_cursor = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "cursor");
    const v_result = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "result");
    const v_before_cursor = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "value"), "slice", [0, _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionStart")]);
    const _p$11 = "\n";
    const v_line = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_before_cursor, "split", [_p$11]), "length");
    const _p$12 = "\n";
    const v_last_break = _M0FP36vectie14moondesk_2dweb6bridge4call(v_before_cursor, "lastIndexOf", [_p$12]);
    const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionStart")) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_last_break);
    const v_column = _p$13;
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
    const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionEnd")) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionStart"));
    const v_selected = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "max", [0, _p$14]);
    const _tmp$2 = v_set_text_content.val;
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4text(v_line);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4text(v_column);
    let _tmp$5;
    const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_selected, 0, ">");
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$15)) {
      const _p$16 = ` · ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_selected)} selected`;
      _tmp$5 = _p$16;
    } else {
      const _p$16 = "";
      _tmp$5 = _p$16;
    }
    const _p$16 = `Ln ${_tmp$3}, Col ${_tmp$4}${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$5)}`;
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [v_cursor, _p$16]);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface"), "dataset"), "searchEngine");
    const _p$17 = "moonedit";
    const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$6, _p$17);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$18)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const v_matches = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_source_editor_matches.val, [v_parts]);
    const _p$19 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLInputElement"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "find")]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$19, () => {
      const _p$20 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "find"), "value"));
      return _p$20;
    }))) {
      const _tmp$7 = v_set_text_content.val;
      const _p$20 = "No search";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [v_result, _p$20]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _p$20 = (v_match) => {
      const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_match, "start"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionStart"));
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$21, () => {
        const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_match, "end"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionEnd"));
        return _p$22;
      });
    };
    const v_active = _M0FP36vectie14moondesk_2dweb6bridge4call(v_matches, "findIndex", [_p$20]);
    const _tmp$7 = v_set_text_content.val;
    let _tmp$8;
    const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_matches, "length"), 0);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$21)) {
      const _p$22 = "0 results";
      _tmp$8 = _p$22;
    } else {
      const _p$22 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3add(v_active, 1), () => 0))}/${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_matches, "length"))}`;
      _tmp$8 = _p$22;
    }
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [v_result, _tmp$8]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_sync_source_editor_chrome.val = _p$9;
  const _p$10 = (v_element, v_direction) => {
    const v_parts = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_source_editor_parts.val, [v_element]);
    const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_parts);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$11)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface"), "dataset"), "searchEngine");
    const _p$12 = "moonedit";
    const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp, _p$12);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$13)) {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface");
      let _tmp$3;
      const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_direction, 0, "<");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$14)) {
        const _p$15 = "previous";
        _tmp$3 = _p$15;
      } else {
        const _p$15 = "next";
        _tmp$3 = _p$15;
      }
      const _p$15 = `[data-testid=\"source-find-${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$3)}\"]`;
      _M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$15]), "click", []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const v_matches = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_source_editor_matches.val, [v_parts]);
    const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_matches, "length"), 0);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$14)) {
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sync_source_editor_chrome.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor")]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const v_current = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "selectionStart");
    let v_match = _M0FP36vectie14moondesk_2dweb6bridge7missing;
    const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_direction, 0, "<");
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$15)) {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_matches])])), "reverse", []);
      const _p$16 = (v_candidate) => {
        const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_candidate, "start"), v_current, "<");
        return _p$17;
      };
      v_match = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "find", [_p$16]), () => {
        const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_matches, "length")) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
        return _M0FP36vectie14moondesk_2dweb6bridge3get(v_matches, _M0FP36vectie14moondesk_2dweb6bridge4text(_p$17));
      });
      v_match;
    } else {
      const _p$16 = (v_candidate) => {
        const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_candidate, "start"), v_current, ">");
        return _p$17;
      };
      v_match = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(v_matches, "find", [_p$16]), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_matches, _M0FP36vectie14moondesk_2dweb6bridge4text(0)));
      v_match;
    }
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "focus", []);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "setSelectionRange", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_match, "start"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_match, "end")]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sync_source_editor_chrome.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor")]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_select_source_editor_match.val = _p$10;
  const _p$11 = (v_editor, v_unindent) => {
    const v_value = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    v_value.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "value");
    const v_start = _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionStart");
    const v_end = _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionEnd");
    const _p$12 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_unindent);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$12, () => {
      const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_start, v_end);
      return _p$13;
    }))) {
      const _p$13 = "  ";
      const _p$14 = "end";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_editor, "setRangeText", [_p$13, v_start, v_end, _p$14]);
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
      const _p$15 = "input";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_editor, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$15, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }], 1))])]);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sync_source_editor_chrome.val, [v_editor]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _tmp = v_value.val;
    const _p$13 = "\n";
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
    const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_start) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
    const v_line_start = _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "lastIndexOf", [_p$13, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "max", [0, _p$14])]), 1);
    const _tmp$3 = v_value.val;
    const _p$15 = "\n";
    const v_next_break = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "indexOf", [_p$15, v_end]);
    let v_line_end;
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_next_break, 0, "<");
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$16)) {
      v_line_end = _M0FP36vectie14moondesk_2dweb6bridge3get(v_value.val, "length");
    } else {
      v_line_end = v_next_break;
    }
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_value.val, "slice", [v_line_start, v_line_end]);
    const _p$17 = "\n";
    const v_lines = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "split", [_p$17]);
    const _p$18 = (v_line) => {
      const _p$19 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_unindent);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$19)) {
        const _p$20 = `  ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_line)}`;
        return _p$20;
      }
      const _p$20 = "  ";
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_line, "startsWith", [_p$20]))) {
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_line, "slice", [2]);
      }
      const _p$21 = "\t";
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(v_line, "startsWith", [_p$21]), () => {
        const _p$22 = " ";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_line, "startsWith", [_p$22]);
      }))) {
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_line, "slice", [1]);
      }
      return v_line;
    };
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_lines, "map", [_p$18]);
    const _p$19 = "\n";
    const v_transformed = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "join", [_p$19]);
    const _p$20 = "select";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_editor, "setRangeText", [v_transformed, v_line_start, v_line_end, _p$20]);
    const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_start, v_end);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$21)) {
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_value.val, "slice", [v_line_start, v_start]), "length"));
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
      const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_start) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_line_start);
      const _p$23 = _tmp$6 - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_transformed, "slice", [0, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "max", [0, _p$22])]), "length"));
      const v_removed = _p$23;
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
      const _p$24 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_start) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "max", [0, v_removed]));
      const v_caret = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "max", [v_line_start, _p$24]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_editor, "setSelectionRange", [v_caret, v_caret]);
    }
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$22 = "input";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_editor, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_p$22, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }], 1))])]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sync_source_editor_chrome.val, [v_editor]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_indent_source_editor_selection.val = _p$11;
  const _p$12 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$13 = "click";
    const _p$14 = (v_event) => {
      let v_open_source;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("Element"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]))) {
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
        const _p$15 = "[data-action=\"git-open-source\"]";
        v_open_source = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "closest", [_p$15]);
      } else {
        v_open_source = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [v_open_source]))) {
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("requestAnimationFrame");
        const _p$15 = () => {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("requestAnimationFrame");
          const _p$16 = () => {
            const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
            const _p$17 = "[data-testid=\"source-editor\"]";
            const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "querySelector", [_p$17]);
            const _p$18 = "start";
            _M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$5, "scrollIntoView", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "block", _1: _p$18 }], 1))]);
            return _M0FP36vectie14moondesk_2dweb6bridge7missing;
          };
          return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$16]);
        };
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$15]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      let v_action;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("Element"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]))) {
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
        const _p$15 = "[data-action^=\"source-find-\"]";
        v_action = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "closest", [_p$15]);
      } else {
        v_action = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      }
      const _p$15 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [v_action]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$15)) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_action, "dataset"), "action");
      const _p$16 = "source-find-previous";
      const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$16);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$17)) {
        const _tmp$3 = v_select_source_editor_match.val;
        const _p$18 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [v_action, _p$18]);
      } else {
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_action, "dataset"), "action");
        const _p$18 = "source-find-next";
        const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$18);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$19)) {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_select_source_editor_match.val, [v_action, 1]);
        }
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "addEventListener", [_p$13, _p$14, true]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$15 = "input";
    const _p$16 = (v_event) => {
      const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("Element"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$17)) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
      const _p$18 = "[data-testid=\"source-editor-input\"], [data-testid=\"source-find\"]";
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "matches", [_p$18]))) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sync_source_editor_chrome.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "addEventListener", [_p$15, _p$16, true]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$17 = "scroll";
    const _p$18 = (v_event) => {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("Element"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]), () => {
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
        const _p$19 = "[data-testid=\"source-editor-input\"]";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "matches", [_p$19]);
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sync_source_editor_chrome.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "addEventListener", [_p$17, _p$18, true]);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$19 = "selectionchange";
    const _p$20 = () => {
      const v_active = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "activeElement");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLTextAreaElement"), "prototype"), "isPrototypeOf", [v_active]), () => {
        const _p$21 = "[data-testid=\"source-editor-input\"]";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_active, "matches", [_p$21]);
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sync_source_editor_chrome.val, [v_active]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "addEventListener", [_p$19, _p$20]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$21 = "pointerdown";
    const _p$22 = (v_event) => {
      const v_finish = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      let v_handle;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("Element"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]))) {
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
        const _p$23 = "[data-action=\"resize-workspace-editors\"]";
        v_handle = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "closest", [_p$23]);
      } else {
        v_handle = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      }
      const _p$23 = ".mooncode-workspace-editors-body";
      const v_body = _M0FP36vectie14moondesk_2dweb6bridge10method__if(v_handle, "closest", [_p$23]);
      const _p$24 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [v_handle]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$24, () => {
        const _p$25 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [v_body]));
        return _p$25;
      }))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
      const v_bounds = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_workspace_editor_split_bounds.val, [v_body]);
      const v_saved_cursor = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "body"), "style"), "cursor");
      const v_saved_user_select = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "body"), "style"), "userSelect");
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "body"), "style");
      const _p$25 = "ew-resize";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$6, "cursor", _p$25);
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "body"), "style");
      const _p$26 = "none";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$7, "userSelect", _p$26);
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_handle, "classList");
      const _p$27 = "is-dragging";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "add", [_p$27]);
      const _p$28 = (v_move_event) => {
        const _tmp$9 = v_set_workspace_editor_split.val;
        const _p$29 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_move_event, "clientX")) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_bounds, "rect"), "left"));
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [v_body, _p$29, true]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      const v_move = _p$28;
      const _p$29 = () => {
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
        const _p$30 = "pointermove";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "removeEventListener", [_p$30, v_move]);
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
        const _p$31 = "pointerup";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "removeEventListener", [_p$31, v_finish.val]);
        const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
        const _p$32 = "pointercancel";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "removeEventListener", [_p$32, v_finish.val]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "body"), "style"), "cursor", v_saved_cursor);
        _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "body"), "style"), "userSelect", v_saved_user_select);
        const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_handle, "classList");
        const _p$33 = "is-dragging";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "remove", [_p$33]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_handle, "focus", []);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      v_finish.val = _p$29;
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
      const _p$30 = "pointermove";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "addEventListener", [_p$30, v_move]);
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
      const _p$31 = "pointerup";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "addEventListener", [_p$31, v_finish.val, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "once", _1: true }], 1))]);
      const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
      const _p$32 = "pointercancel";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "addEventListener", [_p$32, v_finish.val, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "once", _1: true }], 1))]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "addEventListener", [_p$21, _p$22, true]);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$23 = "keydown";
    const _p$24 = (v_event) => {
      const v_target = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_editor = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      let v_handle;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("Element"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]))) {
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
        const _p$25 = "[data-action=\"resize-workspace-editors\"]";
        v_handle = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "closest", [_p$25]);
      } else {
        v_handle = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [v_handle]))) {
        const _p$25 = ".mooncode-workspace-editors-body";
        const v_body = _M0FP36vectie14moondesk_2dweb6bridge4call(v_handle, "closest", [_p$25]);
        const _p$26 = ".source-editor";
        const v_source = _M0FP36vectie14moondesk_2dweb6bridge10method__if(v_body, "querySelector", [_p$26]);
        const _p$27 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [v_body]));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$27, () => {
          const _p$28 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [v_source]));
          return _p$28;
        }))) {
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        }
        const v_current = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_source, "getBoundingClientRect", []), "width");
        let v_direction;
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
        const _p$28 = "ArrowLeft";
        const _p$29 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$7, _p$28);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$29)) {
          const _p$30 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
          v_direction = _p$30;
        } else {
          const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
          const _p$30 = "ArrowRight";
          const _p$31 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$8, _p$30);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$31)) {
            v_direction = 1;
          } else {
            v_direction = 0;
          }
        }
        const _p$30 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_direction, 0);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$30)) {
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
          const _tmp$8 = v_set_workspace_editor_split.val;
          const _p$31 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_direction) * _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "shiftKey")) ? 64 : 24);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [v_body, _M0FP36vectie14moondesk_2dweb6bridge3add(v_current, _p$31), true]);
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      v_target.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
      const v_parts = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_source_editor_parts.val, [v_target.val]);
      const _p$25 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_parts);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$25)) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "isComposing"))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const key = _M0MPC16string6String9to__lower(_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key")));
      const _tmp$7 = v_target.val;
      const _p$26 = ".source-find-disclosure";
      const find_panel = _M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$7, "closest", [_p$26]);
      const input = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor");
      if ((_M0FP36vectie14moondesk_2dweb6bridge7present(find_panel) || _M0FP36vectie14moondesk_2dweb6bridge5equal(v_target.val, input)) && (key === "s" && (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "metaKey")) || _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "ctrlKey"))))) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface");
        const _p$27 = "[data-testid=source-save]";
        const save = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "querySelector", [_p$27]);
        if (_M0FP36vectie14moondesk_2dweb6bridge7present(save) && !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(save, "disabled"))) {
          _M0FP36vectie14moondesk_2dweb6bridge4call(save, "click", []);
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge7present(find_panel)) {
        if (key === "escape") {
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
          _M0FP36vectie14moondesk_2dweb6bridge3put(find_panel, "open", false);
          if (_M0FP36vectie14moondesk_2dweb6bridge7present(_M0FP36vectie14moondesk_2dweb6bridge3get(input, "moonFocus"))) {
            _M0FP36vectie14moondesk_2dweb6bridge4call(input, "moonFocus", []);
          } else {
            _M0FP36vectie14moondesk_2dweb6bridge4call(input, "focus", []);
          }
        } else {
          if (key === "enter" && _M0FP36vectie14moondesk_2dweb6bridge5equal(v_target.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "find"))) {
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
            const _tmp$8 = v_select_source_editor_match.val;
            const _tmp$9 = v_target.val;
            const _p$27 = _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "shiftKey")) ? -1 : 1;
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_tmp$9, _p$27]);
          }
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      v_editor.val = v_target.val;
      const _p$27 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLTextAreaElement"), "prototype"), "isPrototypeOf", [v_editor.val]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$27, () => {
        const _tmp$8 = v_editor.val;
        const _p$28 = "[data-testid=\"source-editor-input\"]";
        const _p$29 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "matches", [_p$28]));
        return _p$29;
      }))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
      const _p$28 = "Tab";
      const _p$29 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$8, _p$28);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$29, () => {
        const _p$30 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "disabled"));
        return _p$30;
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_indent_source_editor_selection.val, [v_editor.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "shiftKey")]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "metaKey"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "ctrlKey")), () => {
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key"), "toLowerCase", []);
        const _p$30 = "f";
        const _p$31 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$9, _p$30);
        return _p$31;
      }))) {
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLInputElement"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "find")]), () => {
          const _p$30 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "find"), "disabled"));
          return _p$30;
        }))) {
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
          const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "find");
          const _p$30 = ".source-find-disclosure";
          const v_disclosure = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "closest", [_p$30]);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLDetailsElement"), "prototype"), "isPrototypeOf", [v_disclosure]))) {
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_disclosure, "open", true);
          }
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "find"), "focus", []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "find"), "select", []);
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "metaKey"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "ctrlKey")), () => {
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key"), "toLowerCase", []);
        const _p$30 = "g";
        const _p$31 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$9, _p$30);
        return _p$31;
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
        const _tmp$9 = v_select_source_editor_match.val;
        const _tmp$10 = v_editor.val;
        let _tmp$11;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "shiftKey"))) {
          const _p$30 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
          _tmp$11 = _p$30;
        } else {
          _tmp$11 = 1;
        }
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_tmp$10, _tmp$11]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface"), "dataset"), "searchEngine");
      const _p$30 = "moonedit";
      const _p$31 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$9, _p$30);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$31, () => _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "metaKey"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "ctrlKey"))), () => {
        const _p$32 = "z";
        const _p$33 = "y";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$32, _p$33]), "includes", [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key"), "toLowerCase", [])]);
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key"), "toLowerCase", []);
        const _p$32 = "y";
        const _p$33 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$10, _p$32);
        const v_redo = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$33, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "shiftKey"));
        const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface");
        let _tmp$12;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_redo)) {
          const _p$34 = "redo";
          _tmp$12 = _p$34;
        } else {
          const _p$34 = "undo";
          _tmp$12 = _p$34;
        }
        const _p$34 = `[data-testid=\"source-${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$12)}\"]`;
        _M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "querySelector", [_p$34]), "click", []);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "addEventListener", [_p$23, _p$24, true]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_install_workspace_editor_interactions.val = _p$12;
  const _p$13 = () => {
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(v_source_editor_runtime_loading.val, () => {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$14 = "[data-testid=\"source-editor-input\"]";
      const _p$15 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$14]));
      return _p$15;
    }))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    v_source_editor_runtime_loading.val = true;
    v_source_editor_runtime_loading.val;
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "load:./source-editor-runtime.js"), []);
    const _p$14 = (v_module) => {
      const _p$15 = (v_paint) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "requestWorkspaceFrame"), [_M0FP36vectie14moondesk_2dweb6bridge6global("window"), v_paint]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_module, "installSourceEditorRuntime", [_p$15]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "then", [_p$14]);
    const _p$15 = (v_error) => {
      v_source_editor_runtime_loading.val = false;
      v_source_editor_runtime_loading.val;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("console");
      const _p$16 = "Source editor assistance failed to load";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "error", [_p$16, v_error]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "catch", [_p$15]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_load_source_editor_runtime.val = _p$13;
  const _p$14 = () => {
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(v_mooncode_markdown_runtime_loading.val, () => {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$15 = "[data-testid=\"mooncode-markdown-source\"]";
      const _p$16 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$15]));
      return _p$16;
    }))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    v_mooncode_markdown_runtime_loading.val = true;
    v_mooncode_markdown_runtime_loading.val;
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "load:./mooncode-markdown-runtime.js"), []);
    const _p$15 = (v_module) => {
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_module, "installMoonCodeMarkdownRuntime", []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "then", [_p$15]);
    const _p$16 = (v_error) => {
      v_mooncode_markdown_runtime_loading.val = false;
      v_mooncode_markdown_runtime_loading.val;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("console");
      const _p$17 = "MoonCode Markdown route runtime failed to load";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "error", [_p$17, v_error]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "catch", [_p$16]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_load_moon_code_markdown_runtime.val = _p$14;
  const _p$15 = () => {
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(v_wiki_docx_runtime_loading.val, () => {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$16 = "[data-testid=\"wiki-docx-document\"]";
      const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$16]));
      return _p$17;
    }))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    v_wiki_docx_runtime_loading.val = true;
    v_wiki_docx_runtime_loading.val;
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "load:./wiki-docx-runtime.js"), []);
    const _p$16 = (v_module) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_module, "installWikiDocxRuntime", []);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "then", [_p$16]);
    const _p$17 = (v_error) => {
      v_wiki_docx_runtime_loading.val = false;
      v_wiki_docx_runtime_loading.val;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("console");
      const _p$18 = "Document editor failed to load";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "error", [_p$18, v_error]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "catch", [_p$17]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_load_wiki_docx_runtime.val = _p$15;
  const _p$16 = () => {
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(v_wiki_pptx_runtime_loading.val, () => {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$17 = "[data-testid=\"office-pptx-preview\"]";
      const _p$18 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$17]));
      return _p$18;
    }))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    v_wiki_pptx_runtime_loading.val = true;
    v_wiki_pptx_runtime_loading.val;
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "load:./wiki-pptx-runtime.js"), []);
    const _p$17 = (v_module) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_module, "installWikiPptxRuntime", []);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "then", [_p$17]);
    const _p$18 = (v_error) => {
      v_wiki_pptx_runtime_loading.val = false;
      v_wiki_pptx_runtime_loading.val;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("console");
      const _p$19 = "Presentation editor failed to load";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "error", [_p$19, v_error]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "catch", [_p$18]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_load_wiki_pptx_runtime.val = _p$16;
  const _p$17 = (v_list) => {
    const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_list, "scrollHeight")) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_list, "scrollTop"));
    const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge6number(_p$18) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_list, "clientHeight"));
    return _p$19;
  };
  v_mooncode_scroll_distance.val = _p$17;
  const _p$18 = () => {
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("cancelAnimationFrame"), [v_mooncode_scroll_frame.val]);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("requestAnimationFrame");
    const _p$19 = () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$20 = ".mooncode-transcript-list";
      const v_list = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$20]);
      const _p$21 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_list);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$21, () => {
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_list, "dataset"), "mdScrollBound");
        const _p$22 = "true";
        const _p$23 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$22);
        return _p$23;
      }))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$22 = "[data-testid=\"mooncode-center\"]";
      const v_surface = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "querySelector", [_p$22]);
      const v_scope = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_surface, "dataset"), "workspaceId"), () => {
        const _p$23 = "";
        return _p$23;
      }), _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_surface, "dataset"), "sessionId"), () => {
        const _p$23 = "";
        return _p$23;
      })])]);
      const _p$23 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_scope, v_mooncode_transcript_scope.val);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$23)) {
        v_mooncode_transcript_scope.val = v_scope;
        v_mooncode_transcript_scope.val;
        const _p$24 = "";
        v_mooncode_transcript_key.val = _p$24;
        v_mooncode_transcript_key.val;
        v_mooncode_stick_to_bottom.val = true;
        v_mooncode_stick_to_bottom.val;
      }
      const _p$24 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_list, v_mooncode_transcript.val);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$24)) {
        v_mooncode_transcript.val = v_list;
        v_mooncode_transcript.val;
        const _p$25 = "";
        v_mooncode_transcript_key.val = _p$25;
        v_mooncode_transcript_key.val;
        v_mooncode_stick_to_bottom.val = true;
        v_mooncode_stick_to_bottom.val;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_mooncode_stick_to_bottom.val)) {
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_list, "scrollTop", _M0FP36vectie14moondesk_2dweb6bridge3get(v_list, "scrollHeight"));
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    v_mooncode_scroll_frame.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_p$19]);
    v_mooncode_scroll_frame.val;
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_mooncode_scroll_transcript_to_bottom.val = _p$18;
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_install_moon_desk_shell_startup.val, []);
  v_workspace_editor_split_ratio.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_install_workspace_editor_interactions.val, []);
  v_source_editor_runtime_loading.val = false;
  const _tmp = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("MutationObserver"), [_M0FP36vectie14moondesk_2dweb20workspace__observers19outside__transcript(v_load_source_editor_runtime.val)]);
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
  const _p$19 = "app";
  _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "observe", [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "getElementById", [_p$19]), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "body")), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "childList", _1: true }, { _0: "subtree", _1: true }], 2))]);
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_load_source_editor_runtime.val, []);
  v_mooncode_markdown_runtime_loading.val = false;
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("MutationObserver"), [v_load_moon_code_markdown_runtime.val]);
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
  const _p$20 = "app";
  _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "observe", [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "getElementById", [_p$20]), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "body")), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "childList", _1: true }, { _0: "subtree", _1: true }], 2))]);
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_load_moon_code_markdown_runtime.val, []);
  v_wiki_docx_runtime_loading.val = false;
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("MutationObserver"), [_M0FP36vectie14moondesk_2dweb20workspace__observers19outside__transcript(v_load_wiki_docx_runtime.val)]);
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
  const _p$21 = "app";
  _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "observe", [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "getElementById", [_p$21]), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "body")), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "childList", _1: true }, { _0: "subtree", _1: true }], 2))]);
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_load_wiki_docx_runtime.val, []);
  v_wiki_pptx_runtime_loading.val = false;
  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("MutationObserver"), [_M0FP36vectie14moondesk_2dweb20workspace__observers19outside__transcript(v_load_wiki_pptx_runtime.val)]);
  const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
  const _p$22 = "app";
  _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "observe", [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "getElementById", [_p$22]), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "body")), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "childList", _1: true }, { _0: "subtree", _1: true }], 2))]);
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_load_wiki_pptx_runtime.val, []);
  v_mooncode_transcript.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
  const _p$23 = "";
  v_mooncode_transcript_key.val = _p$23;
  const _p$24 = "";
  v_mooncode_transcript_scope.val = _p$24;
  v_mooncode_stick_to_bottom.val = true;
  v_mooncode_scroll_frame.val = 0;
  const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
  const _p$25 = "app";
  const v_app = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "getElementById", [_p$25]);
  _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("MutationObserver"), [v_mooncode_scroll_transcript_to_bottom.val]), "observe", [_M0FP36vectie14moondesk_2dweb6bridge11alternative(v_app, () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "body")), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "childList", _1: true }, { _0: "subtree", _1: true }], 2))]);
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_mooncode_scroll_transcript_to_bottom.val, []);
  const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("MutationObserver"), [_M0FP36vectie14moondesk_2dweb20workspace__observers19outside__transcript(v_sync_workspace_editor_splitter.val)]);
  const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge11alternative(v_app, () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "body"));
  const _tmp$12 = { _0: "childList", _1: true };
  const _tmp$13 = { _0: "subtree", _1: true };
  const _tmp$14 = { _0: "attributes", _1: true };
  const _p$26 = "data-coding-focus";
  _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "observe", [_tmp$11, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$12, _tmp$13, _tmp$14, { _0: "attributeFilter", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$26]) }], 4))]);
  const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
  const _p$27 = "resize";
  _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "addEventListener", [_p$27, v_sync_workspace_editor_splitter.val, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "passive", _1: true }], 1))]);
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sync_workspace_editor_splitter.val, []);
  const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge6global("MutationObserver");
  const _p$28 = (records) => {
    if (_M0FP36vectie14moondesk_2dweb20workspace__observers16transcript__only(records)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$29 = "[data-testid=\"source-editor-input\"]";
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "querySelectorAll", [_p$29]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$18 = 0;
    while (true) {
      const _ = _tmp$18;
      if (_ < _bind$2) {
        const item_24161 = _bind$3[_];
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sync_source_editor_chrome.val, [item_24161]);
        _tmp$18 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$16, [_p$28]), "observe", [_M0FP36vectie14moondesk_2dweb6bridge11alternative(v_app, () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "body")), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "childList", _1: true }, { _0: "subtree", _1: true }], 2))]);
  const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
  const _p$29 = "[data-testid=\"source-editor-input\"]";
  const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "querySelectorAll", [_p$29]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp$18 = 0;
  while (true) {
    const _ = _tmp$18;
    if (_ < _bind$2) {
      const item_24363 = _bind$3[_];
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sync_source_editor_chrome.val, [item_24363]);
      _tmp$18 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moondesk_2dweb18shell__runtime__js10initialize({"setUiText": deskImport0["setUiText"], "requestWorkspaceFrame": deskImport1["requestWorkspaceFrame"], "load:./source-editor-runtime.js": () => import("./source-editor-runtime.js"), "load:./mooncode-markdown-runtime.js": () => import("./mooncode-markdown-runtime.js"), "load:./wiki-docx-runtime.js": () => import("./wiki-docx-runtime.js"), "load:./wiki-pptx-runtime.js": () => import("./wiki-pptx-runtime.js")});
