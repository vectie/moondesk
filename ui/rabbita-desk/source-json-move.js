// Generated from ui/desk-web/source_json_move_js/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "./source-json-values.js"
import * as deskImport1 from "./source-json-removal.js"
import * as deskImport2 from "./source-json-insertion.js"
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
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
function _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x) {
  return new _M0TPC13ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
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
function _M0FP36vectie14moondesk_2dweb22source__json__move__js10initialize(bindings) {
  const v_pointer_of = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_prepare_json_move = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_apply_json_move = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p = (v_text, v_pointer, v_destination, v_key, v_position) => {
    const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_pointer);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$3 = "Choose a member or item; the document root cannot be moved.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$3]));
    }
    const v_root = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseJsonDocument"), [v_text]);
    const v_source = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resolveJsonPointer"), [v_root, v_pointer]);
    const v_target = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resolveJsonPointer"), [v_root, v_destination]);
    const _p$3 = "object";
    const _p$4 = "array";
    const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$3, _p$4]), "includes", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "type")]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$6 = "Destination must be an object or array.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$6]));
    }
    const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_destination, v_pointer);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$6, () => {
      const _p$7 = "/";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(v_destination, "startsWith", [_M0FP36vectie14moondesk_2dweb6bridge3add(v_pointer, _p$7)]);
    }))) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$7 = "A value cannot move into itself or its descendant.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$7]));
    }
    const v_from = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "jsonPointerTokens"), [v_pointer]);
    const v_into = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "jsonPointerTokens"), [v_destination]);
    const _p$7 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
    const v_parent_tokens = _M0FP36vectie14moondesk_2dweb6bridge4call(v_from, "slice", [0, _p$7]);
    const v_parent = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resolveJsonPointer"), [v_root, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_pointer_of.val, [v_parent_tokens])]);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parent, "type");
    const _p$8 = "array";
    const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp, _p$8);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$9, () => {
      const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_into, "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_parent_tokens, "length"), ">");
      return _p$10;
    }), () => {
      const _p$10 = (v_part, v_index) => {
        const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_part, _M0FP36vectie14moondesk_2dweb6bridge3get(v_into, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index)));
        return _p$11;
      };
      return _M0FP36vectie14moondesk_2dweb6bridge4call(v_parent_tokens, "every", [_p$10]);
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_into, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parent_tokens, "length")))]);
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Number");
      const _p$10 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
      const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_tmp$2, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_M0FP36vectie14moondesk_2dweb6bridge4call(v_from, "at", [_p$10])]), ">");
      return _p$11;
    }))) {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parent_tokens, "length"));
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("String");
      const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_into, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parent_tokens, "length")))])) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_into, _tmp$2, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$10]));
    }
    const v_target_pointer = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_pointer_of.val, [v_into]);
    const v_removal = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareJsonRemoval"), [v_text, v_pointer]);
    const v_insertion = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareJsonInsertion"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_removal, "output"), v_target_pointer, v_key, v_position, _M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "start"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "end")])]);
    const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_insertion, "output"), v_text);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$10)) {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$11 = "No change. Choose a different position or destination.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$11]));
    }
    const _p$11 = "/";
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3add(v_target_pointer, _p$11);
    let _tmp$3;
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "type");
    const _p$12 = "array";
    const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$12);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$13)) {
      _tmp$3 = v_position;
    } else {
      const _p$14 = "~";
      const _p$15 = "~0";
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_key, "replaceAll", [_p$14, _p$15]);
      const _p$16 = "/";
      const _p$17 = "~1";
      _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "replaceAll", [_p$16, _p$17]);
    }
    const v_moved_pointer = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$2, _tmp$3);
    const v_output_root = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseJsonDocument"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_insertion, "output")]);
    const v_moved = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resolveJsonPointer"), [v_output_root, v_moved_pointer]);
    const _p$14 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_insertion, "output"), "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_moved, "start"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_moved, "end")]), _M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "start"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "end")]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$14)) {
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$15 = "Moved value did not retain its exact text.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$15]));
    }
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "freeze", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "text", _1: v_text }, { _0: "pointer", _1: v_pointer }, { _0: "destination", _1: v_destination }, { _0: "key", _1: v_key }, { _0: "position", _1: v_position }, { _0: "targetPointer", _1: v_target_pointer }, { _0: "movedPointer", _1: v_moved_pointer }, { _0: "output", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_insertion, "output") }, { _0: "sourceBefore", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_removal, "before") }, { _0: "sourceAfter", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_removal, "after") }, { _0: "destinationBefore", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_insertion, "before") }, { _0: "destinationAfter", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_insertion, "after") }], 12))]);
  };
  v_prepare_json_move.val = _p;
  const _p$2 = (v_plan, v_text, v_pointer, v_destination, v_key, v_position) => {
    const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_plan);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$3, () => {
      const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "text"), v_text);
      return _p$4;
    }), () => {
      const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "pointer"), v_pointer);
      return _p$4;
    }), () => {
      const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "destination"), v_destination);
      return _p$4;
    }), () => {
      const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "key"), v_key);
      return _p$4;
    }), () => {
      const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "position"), v_position);
      return _p$4;
    }))) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$4 = "Draft, source or destination changed. Preview the move again.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$4]));
    }
    return _M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "output");
  };
  v_apply_json_move.val = _p$2;
  const _p$3 = (v_tokens) => {
    const _p$4 = (v_key) => {
      const _p$5 = "/";
      const _p$6 = "~";
      const _p$7 = "~0";
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(v_key, "replaceAll", [_p$6, _p$7]);
      const _p$8 = "/";
      const _p$9 = "~1";
      return _M0FP36vectie14moondesk_2dweb6bridge3add(_p$5, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "replaceAll", [_p$8, _p$9]));
    };
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(v_tokens, "map", [_p$4]);
    const _p$5 = "";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "join", [_p$5]);
  };
  v_pointer_of.val = _p$3;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "prepareJsonMove", _1: v_prepare_json_move.val }, { _0: "applyJsonMove", _1: v_apply_json_move.val }], 2));
}

const deskModule = _M0FP36vectie14moondesk_2dweb22source__json__move__js10initialize({"parseJsonDocument": deskImport0["parseJsonDocument"], "resolveJsonPointer": deskImport0["resolveJsonPointer"], "jsonPointerTokens": deskImport0["jsonPointerTokens"], "prepareJsonRemoval": deskImport1["prepareJsonRemoval"], "prepareJsonInsertion": deskImport2["prepareJsonInsertion"]});
export const prepareJsonMove = deskModule["prepareJsonMove"];
export const applyJsonMove = deskModule["applyJsonMove"];
