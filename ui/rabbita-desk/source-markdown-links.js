// Generated from ui/desk-web/source_markdown_links_js/module.mbt by scripts/build-web.mbtx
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
function _M0FP36vectie14moondesk_2dweb27source__markdown__links__js10initialize(_bindings) {
  const v__m_a_r_k_d_o_w_n__l_i_n_k__l_i_m_i_t_s = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_plans = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_escaped_length = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_destination = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_inline_link = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_excluded_source = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_markdown_links = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_prepare_markdown_link_replacement = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_apply_markdown_link_replacement = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = (v_text, v_start) => {
    const v_index = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(v_start);
    let v_depth = 0;
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val));
    const _p$3 = "<";
    const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp, _p$3);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$4)) {
      v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
      v_index.val;
      while (true) {
        const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, "length"), "<");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
          const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_escaped_length.val, [v_text, v_index.val]), 2);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$6)) {
            v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 2);
            v_index.val;
            continue;
          }
          const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val));
          const _p$7 = ">";
          const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$7);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
            return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "start", _1: v_start }, { _0: "end", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1) }], 2));
          }
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val));
          const _p$9 = "<";
          const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$9);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$10, () => {
            const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
            const _p$11 = "[\\r\\n\\u0000-\\u001f\\u007f]";
            const _p$12 = "";
            return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$11, _p$12]), "test", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val))]);
          }))) {
            return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
          }
          v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
          v_index.val;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    }
    while (true) {
      const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, "length"), "<");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
        const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_escaped_length.val, [v_text, v_index.val]), 2);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$6)) {
          v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 2);
          v_index.val;
          continue;
        }
        const v_char = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val));
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$7 = "[\\s<>\\u0000-\\u001f\\u007f]";
        const _p$8 = "u";
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$7, _p$8]), "test", [v_char]))) {
          break;
        }
        const _p$9 = "(";
        const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_char, _p$9);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$10)) {
          v_depth = _M0FP36vectie14moondesk_2dweb6bridge3add(v_depth, 1);
          v_depth;
          const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_depth, _M0FP36vectie14moondesk_2dweb6bridge3get(v__m_a_r_k_d_o_w_n__l_i_n_k__l_i_m_i_t_s.val, "depth"), ">");
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$11)) {
            return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
          }
        }
        const _p$11 = ")";
        const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_char, _p$11);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$12)) {
          const _p$13 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_depth);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$13)) {
            break;
          }
          const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_depth) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
          v_depth = _p$14;
          v_depth;
        }
        v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
        v_index.val;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge5truth(v_depth) ? _M0FP36vectie14moondesk_2dweb6bridge11null__value : _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "start", _1: v_start }, { _0: "end", _1: v_index.val }], 2));
  };
  v_destination.val = _p$2;
  const _p$3 = (v_text, v_start, v_mask) => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_start));
    const _p$4 = "!";
    const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp, _p$4);
    const v_image = _p$5;
    const v_bracket = _M0FP36vectie14moondesk_2dweb6bridge3add(v_start, _M0FP36vectie14moondesk_2dweb6bridge5truth(v_image) ? 1 : 0);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_bracket));
    const _p$6 = "[";
    const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$6);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
      return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    }
    const v_index = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge3add(v_bracket, 1));
    const v_depth = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(1);
    while (true) {
      const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, "length"), "<");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$8, () => v_depth.val))) {
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_mask, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val)), () => {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val));
          const _p$9 = "\n";
          const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$9);
          return _p$10;
        }), () => {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val));
          const _p$9 = "\r";
          const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$9);
          return _p$10;
        }))) {
          return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
        }
        const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_escaped_length.val, [v_text, v_index.val]), 2);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$9)) {
          v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 2);
          v_index.val;
          continue;
        }
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val));
        const _p$10 = "[";
        const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$10);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$11)) {
          v_depth.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_depth.val, 1);
          v_depth.val;
          const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_depth.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v__m_a_r_k_d_o_w_n__l_i_n_k__l_i_m_i_t_s.val, "depth"), ">");
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$12)) {
            return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
          }
        }
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val));
        const _p$12 = "]";
        const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$12);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$13)) {
          const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_depth.val) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
          v_depth.val = _p$14;
          v_depth.val;
        }
        v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
        v_index.val;
        continue;
      } else {
        break;
      }
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(v_depth.val, () => {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val));
      const _p$8 = "(";
      const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$8);
      return _p$9;
    }))) {
      return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    }
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3add(v_bracket, 1);
    const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_index.val) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
    const v_label = _M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "slice", [_tmp$3, _p$8]);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$9 = "\\]\\(";
    const _p$10 = "";
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$9, _p$10]), "test", [v_label]))) {
      return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    }
    v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
    v_index.val;
    while (true) {
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val));
      const _p$11 = " ";
      const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$5, _p$11);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$12, () => {
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val));
        const _p$13 = "\t";
        const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$6, _p$13);
        return _p$14;
      }))) {
        v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
        v_index.val;
        continue;
      } else {
        break;
      }
    }
    const v_token = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_destination.val, [v_text, v_index.val]);
    const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_token);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$11)) {
      return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    }
    v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_token, "end");
    v_index.val;
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val));
    const _p$12 = " ";
    const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$5, _p$12);
    const v_spaced = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$13, () => {
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val));
      const _p$14 = "\t";
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$6, _p$14);
      return _p$15;
    });
    while (true) {
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val));
      const _p$14 = " ";
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$6, _p$14);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$15, () => {
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val));
        const _p$16 = "\t";
        const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$7, _p$16);
        return _p$17;
      }))) {
        v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
        v_index.val;
        continue;
      } else {
        break;
      }
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_spaced, () => {
      const _p$14 = "\"";
      const _p$15 = "'";
      const _p$16 = "(";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$14, _p$15, _p$16]), "includes", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val))]);
    }))) {
      let v_close;
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val));
      const _p$14 = "(";
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$6, _p$14);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$15)) {
        const _p$16 = ")";
        v_close = _p$16;
      } else {
        v_close = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val));
      }
      v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
      v_index.val;
      while (true) {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, "length"), "<");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$16, () => {
          const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val)), v_close);
          return _p$17;
        }))) {
          const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val));
          const _p$17 = "\n";
          const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$7, _p$17);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$18, () => {
            const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val));
            const _p$19 = "\r";
            const _p$20 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$8, _p$19);
            return _p$20;
          }))) {
            return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
          }
          v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_escaped_length.val, [v_text, v_index.val]));
          v_index.val;
          continue;
        } else {
          break;
        }
      }
      const _p$16 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val)), v_close);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$16)) {
        return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      }
      v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
      v_index.val;
      while (true) {
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val));
        const _p$17 = " ";
        const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$7, _p$17);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$18, () => {
          const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val));
          const _p$19 = "\t";
          const _p$20 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$8, _p$19);
          return _p$20;
        }))) {
          v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
          v_index.val;
          continue;
        } else {
          break;
        }
      }
    }
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val));
    const _p$14 = ")";
    const _p$15 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$6, _p$14);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$15)) {
      return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    }
    let v_pos = v_bracket;
    while (true) {
      const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_pos, v_index.val, "<=");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$16)) {
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_mask, _M0FP36vectie14moondesk_2dweb6bridge4text(v_pos)))) {
          return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
        }
        v_pos = _M0FP36vectie14moondesk_2dweb6bridge3add(v_pos, 1);
        v_pos;
        continue;
      } else {
        break;
      }
    }
    let _tmp$7;
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_image)) {
      const _p$16 = "image";
      _tmp$7 = _p$16;
    } else {
      const _p$16 = "link";
      _tmp$7 = _p$16;
    }
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "kind", _1: _tmp$7 }, { _0: "label", _1: v_label }, { _0: "start", _1: v_start }, { _0: "end", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1) }, { _0: "destinationStart", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_token, "start") }, { _0: "destinationEnd", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_token, "end") }, { _0: "destination", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_token, "start"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_token, "end")]) }], 7));
  };
  v_inline_link.val = _p$3;
  const _p$4 = (v_text) => {
    const v_mask = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Uint8Array"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_text, "length")]);
    let v_offset = 0;
    const v_fence = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge11null__value);
    const v_front_matter = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
    const v_html = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
    const v_reference = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
    const _p$5 = "\n";
    const v_lines = _M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "split", [_p$5]);
    let v_number = 0;
    while (true) {
      const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_number, _M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, "length"), "<");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$6)) {
        const v_raw = _M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, _M0FP36vectie14moondesk_2dweb6bridge4text(v_number));
        const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$7 = "\\r$";
        const _p$8 = "";
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$7, _p$8]);
        const _p$9 = "";
        const v_line = _M0FP36vectie14moondesk_2dweb6bridge4call(v_raw, "replace", [_tmp$2, _p$9]);
        const v_end = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "min", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_text, "length"), _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3add(v_offset, _M0FP36vectie14moondesk_2dweb6bridge3get(v_raw, "length")), 1)]);
        let v_excluded = false;
        const _p$10 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_line, "trim", []));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$10)) {
          v_reference.val = false;
          v_reference.val;
        }
        const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_fence.val);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$11, () => {
          const _p$12 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_html.val);
          return _p$12;
        }), () => {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$12 = "^ {0,3}\\[(?:\\\\.|[^\\]\\\\])+\\]:";
          const _p$13 = "";
          return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$12, _p$13]), "test", [v_line]);
        }))) {
          v_reference.val = true;
          v_reference.val;
        }
        const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_number, 0);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$12, () => {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$13 = "^(---|\\+\\+\\+)$";
          const _p$14 = "";
          return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$13, _p$14]), "test", [v_line]);
        }))) {
          v_front_matter.val = v_line;
          v_front_matter.val;
        }
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_front_matter.val)) {
          v_excluded = true;
          v_excluded;
          const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_number, 0, ">");
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$13, () => {
            const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_line, v_front_matter.val);
            return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$14, () => {
              const _tmp$3 = v_front_matter.val;
              const _p$15 = "---";
              const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$15);
              return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$16, () => {
                const _p$17 = "...";
                const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_line, _p$17);
                return _p$18;
              });
            });
          }))) {
            v_front_matter.val = false;
            v_front_matter.val;
          }
        } else {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$13 = "^(?: {0,3}> ?)* {0,3}(?:(?:[-+*]|\\d+[.)])\\s+)?";
          const _p$14 = "";
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$13, _p$14]);
          const _p$15 = "";
          const v_content = _M0FP36vectie14moondesk_2dweb6bridge4call(v_line, "replace", [_tmp$4, _p$15]);
          const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$16 = "^(`{3,}|~{3,})(.*)$";
          const _p$17 = "";
          const v_marker = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$16, _p$17]), "exec", [v_content]);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_fence.val)) {
            v_excluded = true;
            v_excluded;
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_marker, () => {
              const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_marker, _M0FP36vectie14moondesk_2dweb6bridge4text(1)), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), _M0FP36vectie14moondesk_2dweb6bridge3get(v_fence.val, _M0FP36vectie14moondesk_2dweb6bridge4text(0)));
              return _p$18;
            }), () => {
              const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_marker, _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_fence.val, "length"), ">=");
              return _p$18;
            }), () => {
              const _p$18 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_marker, _M0FP36vectie14moondesk_2dweb6bridge4text(2)), "trim", []));
              return _p$18;
            }))) {
              v_fence.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
              v_fence.val;
            }
          } else {
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_marker, () => {
              const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_marker, _M0FP36vectie14moondesk_2dweb6bridge4text(1)), _M0FP36vectie14moondesk_2dweb6bridge4text(0));
              const _p$18 = "`";
              const _p$19 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$6, _p$18);
              return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$19, () => {
                const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_marker, _M0FP36vectie14moondesk_2dweb6bridge4text(2));
                const _p$20 = "`";
                const _p$21 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "includes", [_p$20]));
                return _p$21;
              });
            }))) {
              v_fence.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_marker, _M0FP36vectie14moondesk_2dweb6bridge4text(1));
              v_fence.val;
              v_excluded = true;
              v_excluded;
            } else {
              const _p$18 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_line, "trim", []));
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$18)) {
                v_html.val = false;
                v_html.val;
              }
              const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
              const _p$19 = "<(?:!--|\\?|!\\[CDATA\\[|\\/?[A-Za-z][A-Za-z0-9-]*(?:\\s|>|\\/>))";
              const _p$20 = "";
              const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_p$19, _p$20]);
              const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
              const _p$21 = "\\]\\([ \\t]*<[^<>\\r\\n]*>";
              const _p$22 = "g";
              const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$8, [_p$21, _p$22]);
              const _p$23 = "](__destination__";
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "test", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_line, "replace", [_tmp$9, _p$23])]))) {
                v_html.val = true;
                v_html.val;
              }
              v_excluded = _M0FP36vectie14moondesk_2dweb6bridge11alternative(v_html.val, () => {
                const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
                const _p$24 = "^(?: {4}|\\t| {0,3}>)";
                const _p$25 = "";
                return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$10, [_p$24, _p$25]), "test", [v_line]);
              });
              v_excluded;
            }
          }
        }
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(v_excluded, () => v_reference.val))) {
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_mask, "fill", [1, v_offset, v_end]);
        }
        v_offset = v_end;
        v_offset;
        v_number = _M0FP36vectie14moondesk_2dweb6bridge3add(v_number, 1);
        v_number;
        continue;
      } else {
        break;
      }
    }
    let v_ticks = 0;
    const v_index = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    while (true) {
      const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, "length"), "<");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$6)) {
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_mask, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val)))) {
          v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
          v_index.val;
          continue;
        }
        const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_ticks);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$7, () => {
          const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_escaped_length.val, [v_text, v_index.val]), 2);
          return _p$8;
        }))) {
          v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 2);
          v_index.val;
          continue;
        }
        const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val));
        const _p$8 = "`";
        const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp, _p$8);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$9)) {
          const v_end = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1));
          while (true) {
            const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_end.val));
            const _p$10 = "`";
            const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$10);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$11, () => {
              const _p$12 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_mask, _M0FP36vectie14moondesk_2dweb6bridge4text(v_end.val)));
              return _p$12;
            }))) {
              v_end.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_end.val, 1);
              v_end.val;
              continue;
            } else {
              break;
            }
          }
          const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_end.val) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_index.val);
          const v_count = _p$10;
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_mask, "fill", [1, v_index.val, v_end.val]);
          const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_ticks);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$11)) {
            v_ticks = v_count;
            v_ticks;
          } else {
            const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_ticks, v_count);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$12)) {
              v_ticks = 0;
              v_ticks;
            }
          }
          v_index.val = v_end.val;
          v_index.val;
        } else {
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_ticks)) {
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_mask, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val), 1);
          }
          v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
          v_index.val;
        }
        continue;
      } else {
        break;
      }
    }
    return v_mask;
  };
  v_excluded_source.val = _p$4;
  const _p$5 = (v_text) => {
    const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge4kind(v_text);
    const _p$7 = "string";
    const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_p$6, _p$7);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$8, () => {
      const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_text, "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(v__m_a_r_k_d_o_w_n__l_i_n_k__l_i_m_i_t_s.val, "characters"), ">");
      return _p$9;
    }))) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$9 = "Markdown link inspection requires at most 120,000 UTF-16 units.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$9]));
    }
    const v_mask = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_excluded_source.val, [v_text]);
    const v_links = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    let v_line = 1;
    let v_line_start = 0;
    const v_index = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    while (true) {
      const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, "length"), "<");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$9)) {
        const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val));
        const _p$10 = "\n";
        const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp, _p$10);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$11)) {
          v_line = _M0FP36vectie14moondesk_2dweb6bridge3add(v_line, 1);
          v_line;
          v_line_start = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
          v_line_start;
        }
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_mask, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val)))) {
          v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
          v_index.val;
          continue;
        }
        const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_escaped_length.val, [v_text, v_index.val]), 2);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$12)) {
          v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 2);
          v_index.val;
          continue;
        }
        let v_link;
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val));
        const _p$13 = "[";
        const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$13);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$14, () => {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val));
          const _p$15 = "!";
          const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$15);
          return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$16, () => {
            const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1)));
            const _p$17 = "[";
            const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$17);
            return _p$18;
          });
        }))) {
          v_link = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_inline_link.val, [v_text, v_index.val, v_mask]);
        } else {
          v_link = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
        }
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_link)) {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
          const object_5985 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_5985, v_link]);
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_5985, "line", v_line);
          const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_link, "destinationStart")) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_line_start);
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_5985, "column", _M0FP36vectie14moondesk_2dweb6bridge3add(_p$15, 1));
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_links, "push", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "freeze", [object_5985])]);
          const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_links, "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(v__m_a_r_k_d_o_w_n__l_i_n_k__l_i_m_i_t_s.val, "links"), ">");
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$16)) {
            const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
            const _p$17 = "Markdown link inspection is limited to 1,000 supported links; no partial replacement is available.";
            return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$17]));
          }
          v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_link, "end");
          v_index.val;
        } else {
          v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
          v_index.val;
        }
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "freeze", [v_links]);
  };
  v_markdown_links.val = _p$5;
  const _p$6 = (v_text, v_destination_start, v_replacement, arg_3) => {
    const v_scope = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_3, () => {
      const _p$7 = "one";
      return _p$7;
    });
    const _p$7 = "one";
    const _p$8 = "matching";
    const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$7, _p$8]), "includes", [v_scope]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$9)) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$10 = "Choose one occurrence or all exact matching destinations.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$10]));
    }
    const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge4kind(v_replacement);
    const _p$11 = "string";
    const _p$12 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_p$10, _p$11);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$12, () => {
      const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_replacement, "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(v__m_a_r_k_d_o_w_n__l_i_n_k__l_i_m_i_t_s.val, "characters"), ">");
      return _p$13;
    }))) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$13 = "Replacement destination is too large.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$13]));
    }
    const _tmp = v_inline_link.val;
    const _p$13 = `[link](${_M0FP36vectie14moondesk_2dweb6bridge4text(v_replacement)})`;
    const v_parsed = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_p$13, 0]);
    const _p$14 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_parsed);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$14, () => {
      const _p$15 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parsed, "destination"), v_replacement);
      return _p$15;
    }), () => {
      const _p$15 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parsed, "end"), _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_replacement, "length"), 8));
      return _p$15;
    }))) {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$15 = "Enter one Markdown destination token: docs/guide.md or <docs/user guide.md>. Escape parentheses or balance them. Do not include a title.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$15]));
    }
    const v_links = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_markdown_links.val, [v_text]);
    const _p$15 = (v_link) => {
      const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_link, "destinationStart"), v_destination_start);
      return _p$16;
    };
    const v_selected = _M0FP36vectie14moondesk_2dweb6bridge4call(v_links, "find", [_p$15]);
    const _p$16 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_selected);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$16)) {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$17 = "The selected link is no longer available. Inspect the current draft again.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$17]));
    }
    const _p$17 = (v_link) => {
      const _p$18 = "one";
      const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_scope, _p$18);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$19)) {
        const _p$20 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_link, v_selected);
        return _p$20;
      } else {
        const _p$20 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_link, "destination"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_selected, "destination"));
        return _p$20;
      }
    };
    const v_matches = _M0FP36vectie14moondesk_2dweb6bridge4call(v_links, "filter", [_p$17]);
    let v_output = v_text;
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_matches])])), "reverse", []));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$2) {
        const item_7360 = _bind$3[_];
        v_output = _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge4call(v_output, "slice", [0, _M0FP36vectie14moondesk_2dweb6bridge3get(item_7360, "destinationStart")]), v_replacement), _M0FP36vectie14moondesk_2dweb6bridge4call(v_output, "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_7360, "destinationEnd")]));
        v_output;
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_output, "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(v__m_a_r_k_d_o_w_n__l_i_n_k__l_i_m_i_t_s.val, "characters"), ">");
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$18)) {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$19 = "Result exceeds the 120,000 UTF-16-unit inspection limit.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$19]));
    }
    const v_updated = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_markdown_links.val, [v_output]);
    const v_delta = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_updated, "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_links, "length"));
    const v_same_structure = _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$19, () => {
      const _p$20 = (v_link, v_index) => {
        const v_changed = _M0FP36vectie14moondesk_2dweb6bridge4call(v_matches, "includes", [v_link]);
        const v_current = _M0FP36vectie14moondesk_2dweb6bridge3get(v_updated, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index));
        const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_current, "destinationStart"), _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_link, "destinationStart"), v_delta.val));
        const v_same = _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$21, () => {
          const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_current, "kind"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_link, "kind"));
          return _p$22;
        }), () => {
          const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_current, "label"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_link, "label"));
          return _p$22;
        }), () => {
          const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_current, "destination"), _M0FP36vectie14moondesk_2dweb6bridge5truth(v_changed) ? v_replacement : _M0FP36vectie14moondesk_2dweb6bridge3get(v_link, "destination"));
          return _p$22;
        });
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_changed)) {
          const _tmp$3 = v_delta.val;
          const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_replacement, "length")) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_link, "destination"), "length"));
          v_delta.val = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$3, _p$22);
          v_delta.val;
        }
        return v_same;
      };
      return _M0FP36vectie14moondesk_2dweb6bridge4call(v_links, "every", [_p$20]);
    });
    const _p$20 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_same_structure);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$20)) {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$21 = "Destination would change Markdown inspection structure. Use a different destination token; use <> for an empty destination with a title.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$21]));
    }
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _tmp$4 = { _0: "text", _1: v_text };
    const _tmp$5 = { _0: "destinationStart", _1: v_destination_start };
    const _tmp$6 = { _0: "replacement", _1: v_replacement };
    const _tmp$7 = { _0: "scope", _1: v_scope };
    const _tmp$8 = { _0: "before", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_selected, "destination") };
    const _tmp$9 = { _0: "matches", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "freeze", [v_matches]) };
    const _tmp$10 = { _0: "output", _1: v_output };
    const _p$21 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_selected, "destination"), v_replacement);
    const v_plan = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "freeze", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, { _0: "changed", _1: _p$21 }], 8))]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_plans.val, "add", [v_plan]);
    return v_plan;
  };
  v_prepare_markdown_link_replacement.val = _p$6;
  const _p$7 = (v_plan, v_text, v_destination_start, v_replacement, v_scope) => {
    const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_plan);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$8, () => {
      const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_plans.val, "has", [v_plan]));
      return _p$9;
    }), () => {
      const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "text"), v_text);
      return _p$9;
    }), () => {
      const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "destinationStart"), v_destination_start);
      return _p$9;
    }), () => {
      const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "replacement"), v_replacement);
      return _p$9;
    }), () => {
      const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "scope"), v_scope);
      return _p$9;
    }))) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$9 = "Draft, selected link, replacement or scope changed. Preview the link replacement again.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$9]));
    }
    return _M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "output");
  };
  v_apply_markdown_link_replacement.val = _p$7;
  v__m_a_r_k_d_o_w_n__l_i_n_k__l_i_m_i_t_s.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "freeze", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "characters", _1: 120000 }, { _0: "links", _1: 1000 }, { _0: "depth", _1: 32 }], 3))]);
  v_plans.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("WeakSet"), []);
  const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
  const _p$8 = "[!\"#$%&'()*+,\\-./:;<=>?@[\\\\\\]^_`{|}~]";
  const _p$9 = "";
  const v_punctuation = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$8, _p$9]);
  const _p$10 = (v_text, v_index) => {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index));
    const _p$11 = "\\";
    const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$11);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$12, () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_punctuation, "test", [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_index, 1))), () => {
      const _p$13 = "";
      return _p$13;
    })])))) {
      return 2;
    } else {
      return 1;
    }
  };
  v_escaped_length.val = _p$10;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "MARKDOWN_LINK_LIMITS", _1: v__m_a_r_k_d_o_w_n__l_i_n_k__l_i_m_i_t_s.val }, { _0: "markdownLinks", _1: v_markdown_links.val }, { _0: "prepareMarkdownLinkReplacement", _1: v_prepare_markdown_link_replacement.val }, { _0: "applyMarkdownLinkReplacement", _1: v_apply_markdown_link_replacement.val }], 4));
}

const deskModule = _M0FP36vectie14moondesk_2dweb27source__markdown__links__js10initialize({});
export const MARKDOWN_LINK_LIMITS = deskModule["MARKDOWN_LINK_LIMITS"];
export const markdownLinks = deskModule["markdownLinks"];
export const prepareMarkdownLinkReplacement = deskModule["prepareMarkdownLinkReplacement"];
export const applyMarkdownLinkReplacement = deskModule["applyMarkdownLinkReplacement"];
