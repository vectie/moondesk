// Generated MoonBit module from ui/desk-web/quiet_controls_runtime_js/module.mbt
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
function _M0FP36vectie14moondesk_2dweb6bridge6remove(target, key) {
  return _M0FP36vectie14moondesk_2dweb6bridge7present(target) ? _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Reflect"), "deleteProperty", [target, key]) : true;
}
function _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, name) {
  const host = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "realm");
  if (!_M0FP36vectie14moondesk_2dweb6bridge7present(host)) {
    return _M0FP36vectie14moondesk_2dweb6bridge6global(name);
  }
  if (name === "globalThis") {
    return host;
  }
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Reflect"), "has", [host, name]))) {
    return _M0FP36vectie14moondesk_2dweb6bridge3get(host, name);
  }
  return _M0FP36vectie14moondesk_2dweb6bridge6global(name);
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
function _M0FP36vectie14moondesk_2dweb28quiet__controls__runtime__js10initialize(bindings) {
  const v_popup_selector = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_icon_selector = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_dismissing = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_tooltip_position = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_dismiss_popup = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_install_quiet_controls = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = (v_anchor, v_size, v_viewport, arg_3) => {
    const v_gap = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_3, () => 8);
    const v_left = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_top = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Math");
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Math");
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_anchor, "left");
    const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_anchor, "width")) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_size, "width"));
    const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge6number(_p$3) / _M0FP36vectie14moondesk_2dweb6bridge6number(2);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$3, _p$4);
    const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_viewport, "width")) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_size, "width"));
    const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge6number(_p$5) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_gap);
    v_left.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "max", [v_gap, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "min", [_tmp$4, _p$6])]);
    const v_below = _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_anchor, "bottom"), v_gap);
    let _tmp$5;
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3add(v_below, _M0FP36vectie14moondesk_2dweb6bridge3get(v_size, "height"));
    const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_viewport, "height")) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_gap);
    const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_tmp$6, _p$7, "<=");
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
      _tmp$5 = v_below;
    } else {
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Math");
      const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_anchor, "top")) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_size, "height"));
      const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge6number(_p$9) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_gap);
      _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "max", [v_gap, _p$10]);
    }
    v_top.val = _tmp$5;
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "left", _1: v_left.val }, { _0: "top", _1: v_top.val }], 2));
  };
  v_tooltip_position.val = _p$2;
  const _p$3 = (v_panel, arg_1) => {
    const group_740 = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    const v_restore_focus = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(_M0FP36vectie14moondesk_2dweb6bridge3get(group_740, "restoreFocus"), () => false);
    const v_doc = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(_M0FP36vectie14moondesk_2dweb6bridge3get(group_740, "document"), () => _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_dismissing.val, "has", [v_panel]))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    let v_trigger;
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_panel, "dataset"), "popupTrigger"))) {
      v_trigger = _M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "querySelector", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_panel, "dataset"), "popupTrigger")]);
    } else {
      const _p$4 = ":scope > summary";
      v_trigger = _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel, "querySelector", [_p$4]);
    }
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_panel, "tagName");
    const _p$4 = "DETAILS";
    const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp, _p$4);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_panel, "open", false);
    } else {
      const _p$6 = "[data-popup-dismiss]";
      const v_close = _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel, "querySelector", [_p$6]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_close)) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_dismissing.val, "add", [v_panel]);
        const v_previous = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_close, "dataset"), "popupRestoreFocus");
        _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_close, "dataset"), "popupRestoreFocus", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "String"), [v_restore_focus]));
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_close, "click", []);
        const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_previous, _M0FP36vectie14moondesk_2dweb6bridge7missing);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
          _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge3get(v_close, "dataset"), "popupRestoreFocus");
        } else {
          _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_close, "dataset"), "popupRestoreFocus", v_previous);
        }
      }
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_restore_focus)) {
      _M0FP36vectie14moondesk_2dweb6bridge10method__if(v_trigger, "focus", []);
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_dismiss_popup.val = _p$3;
  const _p$4 = (arg_0, arg_1) => {
    const v_doc = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document"));
    const v_win = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "window"));
    const v_tooltip = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_owner = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_pending = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_previous_title = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_hide_tooltip = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_show_tooltip = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_popups = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_trigger_for = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_belongs_to_popup = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_on_pointer_over = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_on_pointer_out = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_on_focus_in = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_on_pointer_down = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_on_key_down = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_on_toggle = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _p$5 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_win, "clearTimeout", [v_pending.val]);
      v_pending.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      v_pending.val;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_owner.val)) {
        const _tmp = v_owner.val;
        const _p$6 = "aria-describedby";
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "getAttribute", [_p$6]), () => {
          const _p$7 = "";
          return _p$7;
        });
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "RegExp");
        const _p$7 = "\\s+";
        const _p$8 = "";
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "split", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$7, _p$8])]);
        const _p$9 = (v_id) => _M0FP36vectie14moondesk_2dweb6bridge9and__then(v_id, () => {
          const _p$10 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_id, _M0FP36vectie14moondesk_2dweb6bridge3get(v_tooltip.val, "id"));
          return _p$10;
        });
        const v_described = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "filter", [_p$9]);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_described, "length"))) {
          const _tmp$5 = v_owner.val;
          const _p$10 = "aria-describedby";
          const _p$11 = " ";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "setAttribute", [_p$10, _M0FP36vectie14moondesk_2dweb6bridge4call(v_described, "join", [_p$11])]);
        } else {
          const _tmp$5 = v_owner.val;
          const _p$10 = "aria-describedby";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "removeAttribute", [_p$10]);
        }
        const _p$10 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_previous_title.val, _M0FP36vectie14moondesk_2dweb6bridge11null__value);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$10, () => {
          const _tmp$5 = v_owner.val;
          const _p$11 = "title";
          const _p$12 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "hasAttribute", [_p$11]));
          return _p$12;
        }))) {
          const _tmp$5 = v_owner.val;
          const _p$11 = "title";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "setAttribute", [_p$11, v_previous_title.val]);
        }
      }
      v_owner.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      v_owner.val;
      v_previous_title.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      v_previous_title.val;
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_tooltip.val, "hidden", true);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    v_hide_tooltip.val = _p$5;
    const _p$6 = (v_control, arg_1$2) => {
      const v_immediate = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1$2, () => false);
      const _p$7 = () => {
        const _p$8 = "aria-expanded";
        const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(v_control, "getAttribute", [_p$8]);
        const _p$9 = "true";
        const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp, _p$9);
        return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$10, () => {
          const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_control, "tagName");
          const _p$11 = "SUMMARY";
          const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$11);
          return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$12, () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_control, "parentElement"), "open"));
        });
      };
      const v_expanded = _p$7;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_expanded, []))) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_hide_tooltip.val, []);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_owner.val, v_control);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$8, () => {
        const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_tooltip.val, "hidden"));
        return _p$9;
      }))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_hide_tooltip.val, []);
      v_owner.val = v_control;
      v_owner.val;
      const _p$9 = () => {
        const _p$10 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_owner.val, v_control);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$10, () => {
          const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_control, "isConnected"));
          return _p$11;
        }), () => {
          const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_control, "getClientRects", []), "length"));
          return _p$11;
        }), () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_expanded, [])))) {
          return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_hide_tooltip.val, []);
        }
        const _tmp = v_tooltip.val;
        const _p$11 = "aria-label";
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "textContent", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(v_control, "getAttribute", [_p$11]), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_control, "title")));
        const _p$12 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_tooltip.val, "textContent"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$12)) {
          return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_hide_tooltip.val, []);
        }
        const _p$13 = "title";
        v_previous_title.val = _M0FP36vectie14moondesk_2dweb6bridge4call(v_control, "getAttribute", [_p$13]);
        v_previous_title.val;
        const _p$14 = "title";
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_control, "removeAttribute", [_p$14]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_tooltip.val, "hidden", false);
        const v_position = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_tooltip_position.val, [_M0FP36vectie14moondesk_2dweb6bridge4call(v_control, "getBoundingClientRect", []), _M0FP36vectie14moondesk_2dweb6bridge4call(v_tooltip.val, "getBoundingClientRect", []), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "width", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_win, "innerWidth") }, { _0: "height", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_win, "innerHeight") }], 2))]);
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_tooltip.val, "style");
        const _p$15 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_position, "left"))}px`;
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "left", _p$15);
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_tooltip.val, "style");
        const _p$16 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_position, "top"))}px`;
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "top", _p$16);
        const _p$17 = "aria-describedby";
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(v_control, "getAttribute", [_p$17]), () => {
          const _p$18 = "";
          return _p$18;
        });
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "RegExp");
        const _p$18 = "\\s+";
        const _p$19 = "";
        const v_described = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "split", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$18, _p$19])]), "filter", [_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Boolean")]);
        const _p$20 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_described, "includes", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_tooltip.val, "id")]));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$20)) {
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_described, "push", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_tooltip.val, "id")]);
        }
        const _p$21 = "aria-describedby";
        const _p$22 = " ";
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_control, "setAttribute", [_p$21, _M0FP36vectie14moondesk_2dweb6bridge4call(v_described, "join", [_p$22])]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      const v_show = _p$9;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_immediate)) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_show, []);
      } else {
        v_pending.val = _M0FP36vectie14moondesk_2dweb6bridge4call(v_win, "setTimeout", [v_show, 400]);
        v_pending.val;
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    v_show_tooltip.val = _p$6;
    const _p$7 = () => {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "querySelectorAll", [v_popup_selector.val])])]));
      const _p$8 = (v_panel) => {
        const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_dismissing.val, "has", [v_panel]));
        return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$9, () => {
          const _p$10 = "[inert]";
          const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_panel, "closest", [_p$10]));
          return _p$11;
        }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_panel, "getClientRects", []), "length")), () => {
          const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_panel, "tagName");
          const _p$10 = "DETAILS";
          const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$10);
          return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$11, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_panel, "open"));
        });
      };
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "filter", [_p$8]);
    };
    v_popups.val = _p$7;
    const _p$8 = (v_panel) => {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_panel, "dataset"), "popupTrigger"))) {
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "querySelector", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_panel, "dataset"), "popupTrigger")]);
      } else {
        const _p$9 = ":scope > summary";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel, "querySelector", [_p$9]);
      }
    };
    v_trigger_for.val = _p$8;
    const _p$9 = (v_panel, v_target) => {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(v_panel, "contains", [v_target]), () => _M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_trigger_for.val, [v_panel]), "contains", [v_target])))) {
        return true;
      }
      const _p$10 = "[aria-controls]";
      const v_control = _M0FP36vectie14moondesk_2dweb6bridge10method__if(v_target, "closest", [_p$10]);
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Boolean");
      const _p$11 = "aria-controls";
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge10method__if(v_control, "getAttribute", [_p$11]);
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "RegExp");
      const _p$12 = "\\s+";
      const _p$13 = "";
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$2, "split", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$12, _p$13])]);
      const _p$14 = (v_id) => {
        const v_controlled = _M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "getElementById", [v_id]);
        const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_id, _M0FP36vectie14moondesk_2dweb6bridge3get(v_panel, "id"));
        return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$15, () => _M0FP36vectie14moondesk_2dweb6bridge9and__then(v_controlled, () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel, "contains", [v_controlled])));
      };
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$4, "some", [_p$14])]);
    };
    v_belongs_to_popup.val = _p$9;
    const _p$10 = (v_event) => {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "pointerType");
      const _p$11 = "touch";
      const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp, _p$11);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$12)) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const v_control = _M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target"), "closest", [v_icon_selector.val]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_control)) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_show_tooltip.val, [v_control]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    v_on_pointer_over.val = _p$10;
    const _p$11 = (v_event) => {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_owner.val, () => {
        const _p$12 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_owner.val, "contains", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "relatedTarget")]));
        return _p$12;
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_hide_tooltip.val, []);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    v_on_pointer_out.val = _p$11;
    const _p$12 = (v_event) => {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_popups.val, []);
      const _p$13 = (v_item) => {
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "tagName");
        const _p$14 = "DETAILS";
        const _p$15 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$14);
        return _p$15;
      };
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "filter", [_p$13]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$2) {
          const item_5217 = _bind$3[_];
          _L: {
            const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_5217, "dataset"), "popupFocusDismiss");
            const _p$14 = "false";
            const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$14);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$15)) {
              break _L;
            }
            const _p$16 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_belongs_to_popup.val, [item_5217, _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]));
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$16)) {
              _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_dismiss_popup.val, [item_5217, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "document", _1: v_doc }], 1))]);
            }
            break _L;
          }
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const v_control = _M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target"), "closest", [v_icon_selector.val]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_control)) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_show_tooltip.val, [v_control, true]);
      } else {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_hide_tooltip.val, []);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    v_on_focus_in.val = _p$12;
    const _p$13 = (v_event) => {
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_hide_tooltip.val, []);
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_popups.val, []), "reverse", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const item_5633 = _bind$3[_];
          const _p$14 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_belongs_to_popup.val, [item_5633, _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]));
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$14)) {
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_dismiss_popup.val, [item_5633, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "document", _1: v_doc }], 1))]);
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    v_on_pointer_down.val = _p$13;
    const _p$14 = (v_event) => {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
      const _p$15 = "Escape";
      const _p$16 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp, _p$15);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$16, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "defaultPrevented")))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _p$17 = "[data-testid=\"command-palette-panel\"]";
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "querySelector", [_p$17]))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const v_candidates = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_popups.val, []);
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
      const _p$18 = "details[open]";
      const v_disclosure = _M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$2, "closest", [_p$18]);
      const v_nested = _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_disclosure, () => {
        const _p$19 = (v_item) => {
          const _p$20 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_item, v_disclosure);
          return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$20, () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_item, "contains", [v_disclosure]));
        };
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_candidates, "some", [_p$19]);
      })) ? v_disclosure : _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      const v_panel = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(v_nested, () => {
        const _p$19 = (v_item) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_item, "contains", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]);
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_candidates, "findLast", [_p$19]);
      }), () => {
        const _p$19 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_candidates, "at", [_p$19]);
      });
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_panel)) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_hide_tooltip.val, []);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_dismiss_popup.val, [v_panel, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "restoreFocus", _1: true }, { _0: "document", _1: v_doc }], 2))]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "stopImmediatePropagation", []);
      } else {
        const _p$19 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_tooltip.val, "hidden"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$19)) {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_hide_tooltip.val, []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "stopImmediatePropagation", []);
        }
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    v_on_key_down.val = _p$14;
    const _p$15 = (v_event) => {
      const v_panel = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(v_panel, "open"), () => v_owner.val), () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel, "contains", [v_owner.val])))) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_hide_tooltip.val, []);
      }
      const _p$16 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge10method__if(v_panel, "matches", [v_popup_selector.val]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$16, () => {
        const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_panel, "open"));
        return _p$17;
      }))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_popups.val, []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const item_6839 = _bind$3[_];
          const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(item_6839, v_panel);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$17, () => {
            const _p$18 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(item_6839, "contains", [v_panel]));
            return _p$18;
          }), () => {
            const _p$18 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_panel, "contains", [item_6839]));
            return _p$18;
          }))) {
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_dismiss_popup.val, [item_6839, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "document", _1: v_doc }], 1))]);
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    v_on_toggle.val = _p$15;
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_doc, "documentElement"), "dataset"), "quietControls");
    const _p$16 = "ready";
    const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp, _p$16);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$17)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_doc, "documentElement"), "dataset");
    const _p$18 = "ready";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "quietControls", _p$18);
    const _p$19 = "div";
    v_tooltip.val = _M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "createElement", [_p$19]);
    const _tmp$3 = v_tooltip.val;
    const _p$20 = "moon-control-tooltip";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "className", _p$20);
    const _tmp$4 = v_tooltip.val;
    const _p$21 = "moon-control-tooltip";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$4, "id", _p$21);
    const _tmp$5 = v_tooltip.val;
    const _p$22 = "role";
    const _p$23 = "tooltip";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "setAttribute", [_p$22, _p$23]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_tooltip.val, "hidden", true);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_doc, "body"), "append", [v_tooltip.val]);
    v_owner.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    v_pending.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    v_previous_title.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    const _p$24 = "pointerover";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "addEventListener", [_p$24, v_on_pointer_over.val]);
    const _p$25 = "pointerout";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "addEventListener", [_p$25, v_on_pointer_out.val]);
    const _p$26 = "focusin";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "addEventListener", [_p$26, v_on_focus_in.val]);
    const _p$27 = "focusout";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "addEventListener", [_p$27, v_hide_tooltip.val]);
    const _p$28 = "pointerdown";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "addEventListener", [_p$28, v_on_pointer_down.val]);
    const _p$29 = "click";
    const _p$30 = (v_event) => {
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_hide_tooltip.val, []);
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
      const _p$31 = "[data-popup-dismiss]";
      const v_close = _M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$6, "closest", [_p$31]);
      const _p$32 = "[data-popup]";
      const v_panel = _M0FP36vectie14moondesk_2dweb6bridge10method__if(v_close, "closest", [_p$32]);
      const v_trigger = _M0FP36vectie14moondesk_2dweb6bridge9and__then(v_panel, () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_trigger_for.val, [v_panel]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_trigger, () => {
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_close, "dataset"), "popupRestoreFocus");
        const _p$33 = "false";
        const _p$34 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$7, _p$33);
        return _p$34;
      }))) {
        const _p$33 = () => _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(v_trigger, "isConnected"), () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_trigger, "focus", []));
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_win, "requestAnimationFrame", [_p$33]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "addEventListener", [_p$29, _p$30, true]);
    const _p$31 = "toggle";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "addEventListener", [_p$31, v_on_toggle.val, true]);
    const v_seen = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "WeakSet"), []);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "MutationObserver");
    const _p$32 = (records) => {
      if (_M0FP36vectie14moondesk_2dweb20workspace__observers16transcript__only(records)) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_popups.val, []);
      const _p$33 = (v_item) => {
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "tagName");
        const _p$34 = "DETAILS";
        const _p$35 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$8, _p$34);
        return _p$35;
      };
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "filter", [_p$33]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$8 = 0;
      while (true) {
        const _ = _tmp$8;
        if (_ < _bind$2) {
          const item_7748 = _bind$3[_];
          _L: {
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_seen, "has", [item_7748]))) {
              break _L;
            }
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_seen, "add", [item_7748]);
            const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_popups.val, []));
            const _bind$5 = _bind$4.len;
            const _bind$6 = _bind$4.buf;
            let _tmp$9 = 0;
            while (true) {
              const _$2 = _tmp$9;
              if (_$2 < _bind$5) {
                const item_7887 = _bind$6[_$2];
                const _p$34 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(item_7887, item_7748);
                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$34, () => {
                  const _p$35 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(item_7887, "contains", [item_7748]));
                  return _p$35;
                }), () => {
                  const _p$35 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(item_7748, "contains", [item_7887]));
                  return _p$35;
                }))) {
                  _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_dismiss_popup.val, [item_7887, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "document", _1: v_doc }], 1))]);
                }
                _tmp$9 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _p$34 = "[data-popup-dismiss]";
            _M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge4call(item_7748, "querySelector", [_p$34]), "focus", []);
            break _L;
          }
          _tmp$8 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_owner.val, () => {
        const _p$34 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_owner.val, "isConnected"));
        return _p$34;
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_hide_tooltip.val, []);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_observer = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_p$32]);
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_doc, "body");
    const _tmp$8 = { _0: "childList", _1: true };
    const _tmp$9 = { _0: "subtree", _1: true };
    const _tmp$10 = { _0: "attributes", _1: true };
    const _p$33 = "data-popup";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_observer, "observe", [_tmp$7, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, _tmp$9, _tmp$10, { _0: "attributeFilter", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$33]) }], 4))]);
    const _p$34 = "keydown";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_win, "addEventListener", [_p$34, v_on_key_down.val, true]);
    const _p$35 = "resize";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_win, "addEventListener", [_p$35, v_hide_tooltip.val]);
    const _p$36 = "scroll";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_win, "addEventListener", [_p$36, v_hide_tooltip.val, true]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_install_quiet_controls.val = _p$4;
  const _p$5 = "[data-popup], details.desk-toolbar-disclosure, details.primary-nav-compact, details.toolbar-disclosure";
  v_popup_selector.val = _p$5;
  const _p$6 = ".moon-icon-button[aria-label], .mooncode-composer-icon-button[aria-label]";
  v_icon_selector.val = _p$6;
  v_dismissing.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "WeakSet"), []);
  const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge4kind(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document"));
  const _p$8 = "undefined";
  const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_p$7, _p$8);
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$9, () => {
    const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge4kind(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "window"));
    const _p$11 = "undefined";
    const _p$12 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_p$10, _p$11);
    return _p$12;
  }))) {
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_install_quiet_controls.val, []);
  }
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "tooltipPosition", _1: v_tooltip_position.val }, { _0: "dismissPopup", _1: v_dismiss_popup.val }, { _0: "installQuietControls", _1: v_install_quiet_controls.val }], 3));
}
export { _M0FP36vectie14moondesk_2dweb28quiet__controls__runtime__js10initialize as initialize }
