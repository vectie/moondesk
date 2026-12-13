// Generated from ui/desk-web/column_resize_control_js/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "./ui-locale.js"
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
function _M0FP36vectie14moondesk_2dweb27column__resize__control__js10initialize(bindings) {
  const v_clamp = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_create_column_resize_control = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = (v_doc, v_config) => {
    const v_win = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_handle = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_menu = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_drag = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_frame = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_next_x = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_ignore_click = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_horizontal = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_direction = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_apply = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_buttons = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_refresh = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_finish = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _p$3 = () => {
      const v_rect = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_label = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      v_rect.val = _M0FP36vectie14moondesk_2dweb6bridge4call(v_config, "rect", []);
      const _tmp = v_handle.val;
      const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_rect.val);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "hidden", _p$4);
      const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_rect.val);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_menu.val, "open", false);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const v_row = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_horizontal.val, []);
      v_label.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "uiText"), [_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_row, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_config, "rowLabel"))) ? _M0FP36vectie14moondesk_2dweb6bridge3get(v_config, "rowLabel") : _M0FP36vectie14moondesk_2dweb6bridge3get(v_config, "label")]);
      const _tmp$2 = v_handle.val;
      const _p$6 = "aria-label";
      const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "getAttribute", [_p$6]), v_label.val);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
        const _tmp$3 = v_handle.val;
        const _p$8 = "aria-label";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "setAttribute", [_p$8, v_label.val]);
      }
      const _tmp$3 = v_menu.val;
      const _p$8 = "aria-label";
      const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "getAttribute", [_p$8]), v_label.val);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$9)) {
        const _tmp$4 = v_menu.val;
        const _p$10 = "aria-label";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "setAttribute", [_p$10, v_label.val]);
      }
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_handle.val, "classList");
      const _p$10 = "workspace-row-resizer";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "toggle", [_p$10, v_row]);
      const _tmp$5 = v_handle.val;
      const _p$11 = "aria-orientation";
      let _tmp$6;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_row)) {
        const _p$12 = "horizontal";
        _tmp$6 = _p$12;
      } else {
        const _p$12 = "vertical";
        _tmp$6 = _p$12;
      }
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "setAttribute", [_p$11, _tmp$6]);
      let v_labels;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_row)) {
        const _p$12 = "Shorter";
        const _p$13 = "Taller";
        const _p$14 = "Reset height";
        v_labels = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$12, _p$13, _p$14]);
      } else {
        const _p$12 = "Narrower";
        const _p$13 = "Wider";
        const _p$14 = "Reset width";
        v_labels = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$12, _p$13, _p$14]);
      }
      const _tmp$7 = v_buttons.val;
      const _p$12 = (v_button, v_index) => {
        const v_text = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "uiText"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_labels, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index))]);
        const _p$13 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_button, "textContent"), v_text);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$13)) {
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "textContent", v_text);
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "forEach", [_p$12]);
      let v_geometry;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_row)) {
        const _p$13 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rect.val, "left"))}px`;
        const _tmp$8 = { _0: "left", _1: _p$13 };
        const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rect.val, "y")) - _M0FP36vectie14moondesk_2dweb6bridge6number(6);
        const _p$15 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_p$14)}px`;
        const _tmp$9 = { _0: "top", _1: _p$15 };
        const _p$16 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rect.val, "width"))}px`;
        const _tmp$10 = { _0: "width", _1: _p$16 };
        const _p$17 = "12px";
        v_geometry = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, _tmp$9, _tmp$10, { _0: "height", _1: _p$17 }], 4));
      } else {
        const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rect.val, "x")) - _M0FP36vectie14moondesk_2dweb6bridge6number(6);
        const _p$14 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_p$13)}px`;
        const _tmp$8 = { _0: "left", _1: _p$14 };
        const _p$15 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rect.val, "top"))}px`;
        const _tmp$9 = { _0: "top", _1: _p$15 };
        const _p$16 = "12px";
        const _tmp$10 = { _0: "width", _1: _p$16 };
        const _p$17 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rect.val, "height"))}px`;
        v_geometry = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, _tmp$9, _tmp$10, { _0: "height", _1: _p$17 }], 4));
      }
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "entries", [v_geometry]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$8 = 0;
      while (true) {
        const _ = _tmp$8;
        if (_ < _bind$2) {
          const item_3078 = _bind$3[_];
          const v_key = _M0FP36vectie14moondesk_2dweb6bridge3get(item_3078, "0");
          const v_value = _M0FP36vectie14moondesk_2dweb6bridge3get(item_3078, "1");
          const _p$13 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_handle.val, "style"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_key)), v_value);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$13)) {
            _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_handle.val, "style"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_key), v_value);
          }
          _tmp$8 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const group_3214 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_config, "bounds", []);
      const v_min = _M0FP36vectie14moondesk_2dweb6bridge3get(group_3214, "0");
      const v_max = _M0FP36vectie14moondesk_2dweb6bridge3get(group_3214, "1");
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "entries", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "aria-valuemin", _1: v_min }, { _0: "aria-valuemax", _1: v_max }, { _0: "aria-valuenow", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "round", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_config, "value", [])]) }], 3))]));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$9 = 0;
      while (true) {
        const _ = _tmp$9;
        if (_ < _bind$5) {
          const item_3247 = _bind$6[_];
          const v_key = _M0FP36vectie14moondesk_2dweb6bridge3get(item_3247, "0");
          const v_value = _M0FP36vectie14moondesk_2dweb6bridge3get(item_3247, "1");
          const _p$13 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(v_handle.val, "getAttribute", [v_key]), _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [v_value]));
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$13)) {
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_handle.val, "setAttribute", [v_key, v_value]);
          }
          _tmp$9 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    v_refresh.val = _p$3;
    const _p$4 = (arg_0) => {
      const v_cancel = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => false);
      const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_drag.val);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_frame.val, _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$6)) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_win.val, "cancelAnimationFrame", [v_frame.val]);
      }
      v_frame.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      v_frame.val;
      const v_previous = v_drag.val;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_cancel)) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_apply.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_previous, "width")]);
      } else {
        const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_next_x.val, _M0FP36vectie14moondesk_2dweb6bridge11null__value);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
          const _tmp = v_apply.val;
          const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_previous, "width");
          const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_next_x.val) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_previous, "x"));
          const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge6number(_p$8) * _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_previous, "direction"));
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$2, _p$9)]);
        }
      }
      v_next_x.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      v_next_x.val;
      v_drag.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      v_drag.val;
      v_ignore_click.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_previous, "moved");
      v_ignore_click.val;
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_doc, "body"), "classList");
      const _p$7 = "is-resizing-workspace";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "remove", [_p$7]);
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_doc, "body"), "classList");
      const _p$8 = "is-resizing-workspace-row";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "remove", [_p$8]);
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_handle.val, "classList");
      const _p$9 = "is-dragging";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "remove", [_p$9]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge10method__if(v_handle.val, "hasPointerCapture", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_previous, "id")]))) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_handle.val, "releasePointerCapture", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_previous, "id")]);
      }
      const _p$10 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_cancel);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$10)) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_config, "persist", []);
      }
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_refresh.val, []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    v_finish.val = _p$4;
    v_win.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_doc, "defaultView");
    const _p$5 = "div";
    v_handle.val = _M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "createElement", [_p$5]);
    const _tmp = v_handle.val;
    const _p$6 = "workspace-column-resizer";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "className", _p$6);
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_handle.val, "style"), "zIndex", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_config, "layer"), () => 20)]));
    const _tmp$2 = v_handle.val;
    const _p$7 = `workspace-resize-${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_config, "id"))}`;
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "id", _p$7);
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_handle.val, "dataset"), "columnResize", _M0FP36vectie14moondesk_2dweb6bridge3get(v_config, "id"));
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_handle.val, "tabIndex", 0);
    const _tmp$3 = v_handle.val;
    const _p$8 = "role";
    const _p$9 = "separator";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "setAttribute", [_p$8, _p$9]);
    const _tmp$4 = v_handle.val;
    const _p$10 = "aria-label";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "setAttribute", [_p$10, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "uiText"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_config, "label")])]);
    const _tmp$5 = v_handle.val;
    const _p$11 = "aria-controls";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "setAttribute", [_p$11, _M0FP36vectie14moondesk_2dweb6bridge3get(v_config, "controls")]);
    const _tmp$6 = v_handle.val;
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "uiText");
    const _p$12 = "Drag to resize; click for options";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$6, "title", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$12]));
    const _p$13 = "details";
    v_menu.val = _M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "createElement", [_p$13]);
    const _tmp$8 = v_menu.val;
    const _p$14 = "code-column-resize-menu";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$8, "className", _p$14);
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_menu.val, "dataset");
    const _p$15 = "true";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$9, "popup", _p$15);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_menu.val, "dataset");
    const _p$16 = `#${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_handle.val, "id"))}`;
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$10, "popupTrigger", _p$16);
    const _tmp$11 = v_menu.val;
    const _p$17 = "aria-label";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "setAttribute", [_p$17, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "uiText"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_config, "label")])]);
    const _p$18 = "summary";
    const v_summary = _M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "createElement", [_p$18]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_summary, "hidden", true);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_menu.val, "append", [v_summary]);
    v_drag.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    v_frame.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    v_next_x.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    v_ignore_click.val = false;
    const _p$19 = () => {
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge10method__if(v_config, "orientation", []);
      const _p$20 = "horizontal";
      const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$12, _p$20);
      return _p$21;
    };
    v_horizontal.val = _p$19;
    const _p$20 = () => {
      const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge4kind(_M0FP36vectie14moondesk_2dweb6bridge3get(v_config, "direction"));
      const _p$22 = "function";
      const _p$23 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_p$21, _p$22);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$23)) {
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_config, "direction", []);
      } else {
        return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_config, "direction"), () => 1);
      }
    };
    v_direction.val = _p$20;
    const _p$21 = (v_event) => _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge5truth(v_drag.val) ? _M0FP36vectie14moondesk_2dweb6bridge3get(v_drag.val, "horizontal") : _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_horizontal.val, [])) ? _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "clientY") : _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "clientX");
    const v_coordinate = _p$21;
    const _p$22 = (v_pixels) => {
      const group_1439 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_config, "bounds", []);
      const v_min = _M0FP36vectie14moondesk_2dweb6bridge3get(group_1439, "0");
      const v_max = _M0FP36vectie14moondesk_2dweb6bridge3get(group_1439, "1");
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_config, "change", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_clamp.val, [v_pixels, v_min, v_max])]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    v_apply.val = _p$22;
    v_buttons.val = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const _p$23 = "Narrower";
    const _p$24 = -_M0FP36vectie14moondesk_2dweb6bridge6number(32);
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$23, _p$24]);
    const _p$25 = "Wider";
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$25, 32]);
    const _p$26 = "Reset width";
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$12, _tmp$13, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$26, 0])]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$14 = 0;
    while (true) {
      const _ = _tmp$14;
      if (_ < _bind$2) {
        const item_1533 = _bind$3[_];
        const v_name = _M0FP36vectie14moondesk_2dweb6bridge3get(item_1533, "0");
        const v_amount = _M0FP36vectie14moondesk_2dweb6bridge3get(item_1533, "1");
        const _p$27 = "button";
        const v_button = _M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "createElement", [_p$27]);
        const _p$28 = "button";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "type", _p$28);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "textContent", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "uiText"), [v_name]));
        const _p$29 = "click";
        const _p$30 = () => {
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_amount)) {
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_apply.val, [_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge4call(v_config, "value", []), v_amount)]);
          } else {
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_config, "reset", []);
          }
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_config, "persist", []);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_menu.val, "open", false);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_refresh.val, []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_handle.val, "focus", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_button, "addEventListener", [_p$29, _p$30]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_menu.val, "append", [v_button]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_buttons.val, "push", [v_button]);
        _tmp$14 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_doc, "body"), "append", [v_handle.val, v_menu.val]);
    const _p$27 = (v_event) => {
      const v_rect = _M0FP36vectie14moondesk_2dweb6bridge4call(v_handle.val, "getBoundingClientRect", []);
      const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_menu.val, "style");
      const _tmp$16 = v_clamp.val;
      const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "right"), 6);
      const _p$28 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_win.val, "innerWidth")) - _M0FP36vectie14moondesk_2dweb6bridge6number(156);
      const _p$29 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$16, [_tmp$17, 8, _p$28]))}px`;
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$15, "left", _p$29);
      const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_menu.val, "style");
      const _tmp$19 = v_clamp.val;
      const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "clientY"), () => _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "top"), 80));
      const _p$30 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_win.val, "innerHeight")) - _M0FP36vectie14moondesk_2dweb6bridge6number(140);
      const _p$31 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$19, [_tmp$20, 8, _p$30]))}px`;
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$18, "top", _p$31);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_menu.val, "open", true);
      const _tmp$21 = v_menu.val;
      const _p$32 = "button";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$21, "querySelector", [_p$32]), "focus", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_open_menu = _p$27;
    const _tmp$15 = v_handle.val;
    const _p$28 = "pointerdown";
    const _p$29 = (v_event) => {
      const _p$30 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "button"), 0);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$30)) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_menu.val, "open", false);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_handle.val, "focus", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
      v_drag.val = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "pointerId") }, { _0: "x", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_coordinate, [v_event]) }, { _0: "horizontal", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_horizontal.val, []) }, { _0: "direction", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_direction.val, []) }, { _0: "width", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(v_config, "value", []) }, { _0: "moved", _1: false }], 6));
      v_drag.val;
      v_ignore_click.val = false;
      v_ignore_click.val;
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_handle.val, "setPointerCapture", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "pointerId")]);
      const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_doc, "body"), "classList");
      const _p$31 = "is-resizing-workspace";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "add", [_p$31]);
      const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_doc, "body"), "classList");
      const _p$32 = "is-resizing-workspace-row";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "toggle", [_p$32, _M0FP36vectie14moondesk_2dweb6bridge3get(v_drag.val, "horizontal")]);
      const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_handle.val, "classList");
      const _p$33 = "is-dragging";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$18, "add", [_p$33]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "addEventListener", [_p$28, _p$29]);
    const _tmp$16 = v_handle.val;
    const _p$30 = "pointermove";
    const _p$31 = (v_event) => {
      const _p$32 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_drag.val);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$32, () => {
        const _p$33 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "pointerId"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_drag.val, "id"));
        return _p$33;
      }))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
      const _p$33 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_coordinate, [v_event])) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_drag.val, "x"));
      const _p$34 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "abs", [_p$33]), 3, ">");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$34)) {
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_drag.val, "moved", true);
      }
      const _p$35 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_drag.val, "moved"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$35)) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      v_next_x.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_coordinate, [v_event]);
      v_next_x.val;
      const _p$36 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_frame.val, _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$36)) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _tmp$18 = v_win.val;
      const _p$37 = () => {
        v_frame.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
        v_frame.val;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_drag.val, () => {
          const _p$38 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_next_x.val, _M0FP36vectie14moondesk_2dweb6bridge11null__value);
          return _p$38;
        }))) {
          const _tmp$19 = v_apply.val;
          const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_drag.val, "width");
          const _p$38 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_next_x.val) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_drag.val, "x"));
          const _p$39 = _M0FP36vectie14moondesk_2dweb6bridge6number(_p$38) * _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_drag.val, "direction"));
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$19, [_M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$20, _p$39)]);
        }
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_refresh.val, []);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      v_frame.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$18, "requestAnimationFrame", [_p$37]);
      v_frame.val;
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "addEventListener", [_p$30, _p$31]);
    const _tmp$17 = v_handle.val;
    const _p$32 = "pointerup";
    const _p$33 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_finish.val, []);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "addEventListener", [_p$32, _p$33]);
    const _tmp$18 = v_handle.val;
    const _p$34 = "pointercancel";
    const _p$35 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_finish.val, [true]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$18, "addEventListener", [_p$34, _p$35]);
    const _tmp$19 = v_handle.val;
    const _p$36 = "lostpointercapture";
    const _p$37 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_finish.val, []);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$19, "addEventListener", [_p$36, _p$37]);
    const _tmp$20 = v_handle.val;
    const _p$38 = "click";
    const _p$39 = (v_event) => {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_ignore_click.val)) {
        v_ignore_click.val = false;
        v_ignore_click.val;
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_open_menu, [v_event]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$20, "addEventListener", [_p$38, _p$39]);
    const _tmp$21 = v_handle.val;
    const _p$40 = "keydown";
    const _p$41 = (v_event) => {
      const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
      const _p$42 = "Escape";
      const _p$43 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$22, _p$42);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$43, () => v_drag.val))) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_finish.val, [true]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
      const _p$44 = "Enter";
      const _p$45 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$23, _p$44);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$45, () => {
        const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
        const _p$46 = " ";
        const _p$47 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$24, _p$46);
        return _p$47;
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_open_menu, []);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const group_6033 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_config, "bounds", []);
      const v_min = _M0FP36vectie14moondesk_2dweb6bridge3get(group_6033, "0");
      const v_max = _M0FP36vectie14moondesk_2dweb6bridge3get(group_6033, "1");
      const _p$46 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "shiftKey")) ? 64 : 16) * _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_direction.val, []));
      const v_step = _p$46;
      let v_pixels;
      const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
      let _tmp$25;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_horizontal.val, []))) {
        const _p$47 = "ArrowUp";
        _tmp$25 = _p$47;
      } else {
        const _p$47 = "ArrowLeft";
        _tmp$25 = _p$47;
      }
      const _p$47 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$24, _tmp$25);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$47)) {
        const _p$48 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge4call(v_config, "value", [])) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_step);
        v_pixels = _p$48;
      } else {
        const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
        let _tmp$27;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_horizontal.val, []))) {
          const _p$48 = "ArrowDown";
          _tmp$27 = _p$48;
        } else {
          const _p$48 = "ArrowRight";
          _tmp$27 = _p$48;
        }
        const _p$48 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$26, _tmp$27);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$48)) {
          v_pixels = _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge4call(v_config, "value", []), v_step);
        } else {
          const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
          const _p$49 = "Home";
          const _p$50 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$28, _p$49);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$50)) {
            v_pixels = v_min;
          } else {
            const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
            const _p$51 = "End";
            const _p$52 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$29, _p$51);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$52)) {
              v_pixels = v_max;
            } else {
              v_pixels = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
            }
          }
        }
      }
      const _p$48 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_pixels, _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$48)) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_apply.val, [v_pixels]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_config, "persist", []);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_refresh.val, []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$21, "addEventListener", [_p$40, _p$41]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_refresh.val, []);
    const _tmp$22 = { _0: "refresh", _1: v_refresh.val };
    const _p$42 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_finish.val, [true]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_handle.val, "remove", []);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_menu.val, "remove", []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$22, { _0: "dispose", _1: _p$42 }], 2));
  };
  v_create_column_resize_control.val = _p$2;
  const _p$3 = (v_value, v_min, v_max) => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "max", [v_min, _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "min", [v_max, v_value])]);
  v_clamp.val = _p$3;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "createColumnResizeControl", _1: v_create_column_resize_control.val }], 1));
}

const deskModule = _M0FP36vectie14moondesk_2dweb27column__resize__control__js10initialize({"uiText": deskImport0["uiText"]});
export const createColumnResizeControl = deskModule["createColumnResizeControl"];
