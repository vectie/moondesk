// Generated from ui/desk-web/document_editing_runtime_js/module.mbt by scripts/build-web.mbtx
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
function _M0FP36vectie14moondesk_2dweb30document__editing__runtime__js10initialize(_bindings) {
  const v_editors = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_format_glyphs = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_format_markdown_selection = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_enhance_document_editors = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p = (v_text, v_start, v_end, v_command) => {
    const v_selected = _M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "slice", [v_start, v_end]);
    const _p$2 = "**";
    const _p$3 = "**";
    const _p$4 = "bold text";
    const _tmp = { _0: "bold", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$2, _p$3, _p$4]) };
    const _p$5 = "_";
    const _p$6 = "_";
    const _p$7 = "italic text";
    const _tmp$2 = { _0: "italic", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$5, _p$6, _p$7]) };
    const _p$8 = "`";
    const _p$9 = "`";
    const _p$10 = "code";
    const _tmp$3 = { _0: "code", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$8, _p$9, _p$10]) };
    const _p$11 = "[";
    const _p$12 = "](https://example.com)";
    const _p$13 = "link text";
    const v_wrappers = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, _tmp$3, { _0: "link", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$11, _p$12, _p$13]) }], 4));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_wrappers, _M0FP36vectie14moondesk_2dweb6bridge4text(v_command)))) {
      const group_975 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_wrappers, _M0FP36vectie14moondesk_2dweb6bridge4text(v_command));
      const v_before = _M0FP36vectie14moondesk_2dweb6bridge3get(group_975, "0");
      const v_after = _M0FP36vectie14moondesk_2dweb6bridge3get(group_975, "1");
      const v_fallback = _M0FP36vectie14moondesk_2dweb6bridge3get(group_975, "2");
      const v_value = _M0FP36vectie14moondesk_2dweb6bridge11alternative(v_selected, () => v_fallback);
      return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "text", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "slice", [0, v_start]), v_before), v_value), v_after), _M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "slice", [v_end])) }, { _0: "start", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(v_start, _M0FP36vectie14moondesk_2dweb6bridge3get(v_before, "length")) }, { _0: "end", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3add(v_start, _M0FP36vectie14moondesk_2dweb6bridge3get(v_before, "length")), _M0FP36vectie14moondesk_2dweb6bridge3get(v_value, "length")) }], 3));
    }
    const _p$14 = "table";
    const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_command, _p$14);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$15)) {
      const _p$16 = "\n| Column | Value |\n| --- | --- |\n| Item | Detail |\n";
      const v_value = _p$16;
      return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "text", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "slice", [0, v_start]), v_value), _M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "slice", [v_end])) }, { _0: "start", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(v_start, 3) }, { _0: "end", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(v_start, 9) }], 3));
    }
    const _p$16 = "\n";
    const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_start) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
    const v_line_start = _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "lastIndexOf", [_p$16, _p$17]), 1);
    const _p$18 = "\n";
    const v_ending = _M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "indexOf", [_p$18, v_end]);
    let v_line_end;
    const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_ending, 0, "<");
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$19)) {
      v_line_end = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, "length");
    } else {
      v_line_end = v_ending;
    }
    const _p$20 = "## ";
    const _tmp$4 = { _0: "heading", _1: _p$20 };
    const _p$21 = "- ";
    const _tmp$5 = { _0: "list", _1: _p$21 };
    const _p$22 = "1. ";
    const _tmp$6 = { _0: "ordered", _1: _p$22 };
    const _p$23 = "> ";
    const _tmp$7 = { _0: "quote", _1: _p$23 };
    const _p$24 = "- [ ] ";
    const v_prefix = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, _tmp$6, _tmp$7, { _0: "checklist", _1: _p$24 }], 5)), _M0FP36vectie14moondesk_2dweb6bridge4text(v_command));
    const _p$25 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_prefix);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$25)) {
      return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "text", _1: v_text }, { _0: "start", _1: v_start }, { _0: "end", _1: v_end }], 3));
    }
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "slice", [v_line_start, v_line_end]);
    const _p$26 = "\n";
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "split", [_p$26]);
    const _p$27 = (v_line) => {
      const _p$28 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_prefix)}${_M0FP36vectie14moondesk_2dweb6bridge4text(v_line)}`;
      return _p$28;
    };
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "map", [_p$27]);
    const _p$28 = "\n";
    const v_block = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "join", [_p$28]);
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "text", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "slice", [0, v_line_start]), v_block), _M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "slice", [v_line_end])) }, { _0: "start", _1: v_line_start }, { _0: "end", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(v_line_start, _M0FP36vectie14moondesk_2dweb6bridge3get(v_block, "length")) }], 3));
  };
  v_format_markdown_selection.val = _p;
  const _p$2 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$3 = "textarea.markdown-editor";
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelectorAll", [_p$3]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$2) {
        const item_2003 = _bind$3[_];
        _L: {
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_editors.val, "has", [item_2003]))) {
            break _L;
          }
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_editors.val, "add", [item_2003]);
          const _p$4 = ".markdown-edit-surface";
          const v_surface = _M0FP36vectie14moondesk_2dweb6bridge4call(item_2003, "closest", [_p$4]);
          const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_surface);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
            break _L;
          }
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
          const _p$6 = "div";
          const v_toolbar = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "createElement", [_p$6]);
          const _p$7 = "document-format-toolbar";
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_toolbar, "className", _p$7);
          const _p$8 = "role";
          const _p$9 = "toolbar";
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_toolbar, "setAttribute", [_p$8, _p$9]);
          const _p$10 = "aria-label";
          const _p$11 = "Format note";
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_toolbar, "setAttribute", [_p$10, _p$11]);
          const _p$12 = (v_command) => {
            const v_change = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_format_markdown_selection.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(item_2003, "value"), _M0FP36vectie14moondesk_2dweb6bridge3get(item_2003, "selectionStart"), _M0FP36vectie14moondesk_2dweb6bridge3get(item_2003, "selectionEnd"), v_command]);
            _M0FP36vectie14moondesk_2dweb6bridge3put(item_2003, "value", _M0FP36vectie14moondesk_2dweb6bridge3get(v_change, "text"));
            const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
            const _p$13 = "input";
            _M0FP36vectie14moondesk_2dweb6bridge4call(item_2003, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$13, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }], 1))])]);
            _M0FP36vectie14moondesk_2dweb6bridge4call(item_2003, "focus", []);
            _M0FP36vectie14moondesk_2dweb6bridge4call(item_2003, "setSelectionRange", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_change, "start"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_change, "end")]);
            return _M0FP36vectie14moondesk_2dweb6bridge7missing;
          };
          const v_apply = _p$12;
          const _p$13 = "heading";
          const _p$14 = "Heading";
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$13, _p$14]);
          const _p$15 = "bold";
          const _p$16 = "Bold";
          const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$15, _p$16]);
          const _p$17 = "italic";
          const _p$18 = "Italic";
          const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$17, _p$18]);
          const _p$19 = "link";
          const _p$20 = "Link";
          const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$19, _p$20]);
          const _p$21 = "list";
          const _p$22 = "List";
          const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$21, _p$22]);
          const _p$23 = "ordered";
          const _p$24 = "Numbered";
          const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$23, _p$24]);
          const _p$25 = "checklist";
          const _p$26 = "Checklist";
          const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$25, _p$26]);
          const _p$27 = "quote";
          const _p$28 = "Quote";
          const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$27, _p$28]);
          const _p$29 = "code";
          const _p$30 = "Code";
          const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$29, _p$30]);
          const _p$31 = "table";
          const _p$32 = "Table";
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$31, _p$32])]));
          const _bind$5 = _bind$4.len;
          const _bind$6 = _bind$4.buf;
          let _tmp$13 = 0;
          while (true) {
            const _$2 = _tmp$13;
            if (_$2 < _bind$5) {
              const item_2781 = _bind$6[_$2];
              const v_id = _M0FP36vectie14moondesk_2dweb6bridge3get(item_2781, "0");
              const v_label = _M0FP36vectie14moondesk_2dweb6bridge3get(item_2781, "1");
              const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
              const _p$33 = "button";
              const v_button = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "createElement", [_p$33]);
              const _p$34 = "button";
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "type", _p$34);
              const _p$35 = "secondary-button";
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "className", _p$35);
              _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_button, "dataset"), "format", v_id);
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "title", v_label);
              const _p$36 = "aria-label";
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_button, "setAttribute", [_p$36, v_label]);
              const v_glyph = _M0FP36vectie14moondesk_2dweb6bridge3get(v_format_glyphs.val, _M0FP36vectie14moondesk_2dweb6bridge4text(v_id));
              let _tmp$15;
              const _p$37 = "<";
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_glyph, "startsWith", [_p$37]))) {
                const _p$38 = `<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">${_M0FP36vectie14moondesk_2dweb6bridge4text(v_glyph)}</svg>`;
                _tmp$15 = _p$38;
              } else {
                const _p$38 = `<span aria-hidden=\"true\">${_M0FP36vectie14moondesk_2dweb6bridge4text(v_glyph)}</span>`;
                _tmp$15 = _p$38;
              }
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "innerHTML", _tmp$15);
              const _p$38 = "pointerdown";
              const _p$39 = (v_event) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_button, "addEventListener", [_p$38, _p$39]);
              const _p$40 = "click";
              const _p$41 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_apply, [v_id]);
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_button, "addEventListener", [_p$40, _p$41]);
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_toolbar, "append", [v_button]);
              _tmp$13 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
          const _p$33 = "select";
          const v_ai = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "createElement", [_p$33]);
          const _p$34 = "aria-label";
          const _p$35 = "Rewrite selected text with AI";
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_ai, "setAttribute", [_p$34, _p$35]);
          const _p$36 = "";
          const _p$37 = "Rewrite selection…";
          const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$36, _p$37]);
          const _p$38 = "clearer";
          const _p$39 = "Make clearer";
          const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$38, _p$39]);
          const _p$40 = "shorter";
          const _p$41 = "Make shorter";
          const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$40, _p$41]);
          const _p$42 = "formal";
          const _p$43 = "Make more formal";
          const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$42, _p$43]);
          const _p$44 = "explain";
          const _p$45 = "Explain selection";
          const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$15, _tmp$16, _tmp$17, _tmp$18, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$44, _p$45])]));
          const _bind$8 = _bind$7.len;
          const _bind$9 = _bind$7.buf;
          let _tmp$19 = 0;
          while (true) {
            const _$2 = _tmp$19;
            if (_$2 < _bind$8) {
              const item_3816 = _bind$9[_$2];
              const v_value = _M0FP36vectie14moondesk_2dweb6bridge3get(item_3816, "0");
              const v_label = _M0FP36vectie14moondesk_2dweb6bridge3get(item_3816, "1");
              const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
              const _p$46 = "option";
              const v_option = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$20, "createElement", [_p$46]);
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_option, "value", v_value);
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_option, "textContent", v_label);
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_ai, "append", [v_option]);
              _tmp$19 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const v_selection = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "start", _1: 0 }, { _0: "end", _1: 0 }], 2));
          const _p$46 = "select";
          const _p$47 = () => {
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_selection, "start", _M0FP36vectie14moondesk_2dweb6bridge3get(item_2003, "selectionStart"));
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_selection, "end", _M0FP36vectie14moondesk_2dweb6bridge3get(item_2003, "selectionEnd"));
            return _M0FP36vectie14moondesk_2dweb6bridge7missing;
          };
          _M0FP36vectie14moondesk_2dweb6bridge4call(item_2003, "addEventListener", [_p$46, _p$47]);
          const _p$48 = "change";
          const _p$49 = () => {
            const _p$50 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_ai, "value"));
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$50)) {
              return _M0FP36vectie14moondesk_2dweb6bridge7missing;
            }
            const v_selected = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(item_2003, "value"), "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_selection, "start"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_selection, "end")]);
            const _p$51 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_selected, "trim", []));
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$51)) {
              _M0FP36vectie14moondesk_2dweb6bridge4call(item_2003, "focus", []);
              const _p$52 = "";
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_ai, "value", _p$52);
              return _M0FP36vectie14moondesk_2dweb6bridge7missing;
            }
            const _p$52 = ".quiet-path";
            const v_path = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_surface, "querySelector", [_p$52]), "textContent"), () => {
              const _p$53 = "current document";
              return _p$53;
            });
            let v_instruction;
            const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_ai, "value");
            const _p$53 = "explain";
            const _p$54 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$20, _p$53);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$54)) {
              const _p$55 = "Explain this selection.";
              v_instruction = _p$55;
            } else {
              const _p$55 = `Rewrite only this selected passage to make it ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_ai, "value"))}. Preserve factual meaning and surrounding content. Show the proposed replacement before applying it.`;
              v_instruction = _p$55;
            }
            const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge6global("globalThis");
            const _p$55 = "ask-selection";
            const _p$56 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_instruction)}\n\nDocument: ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_path)}\nSelected passage:\n${_M0FP36vectie14moondesk_2dweb6bridge4text(v_selected)}`;
            const _p$57 = "draft";
            const _p$58 = "";
            const _p$59 = "";
            _M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$21, "__moondeskWorkspaceFeaturesDispatch", [_p$55, _p$56, _p$57, _p$58, _p$59]);
            const _p$60 = "";
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_ai, "value", _p$60);
            return _M0FP36vectie14moondesk_2dweb6bridge7missing;
          };
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_ai, "addEventListener", [_p$48, _p$49]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_toolbar, "append", [v_ai]);
          const _p$50 = ".site-toolbar";
          _M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge4call(v_surface, "querySelector", [_p$50]), "after", [v_toolbar]);
          const _p$51 = "keydown";
          const _p$52 = (v_event) => {
            const _p$53 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "metaKey"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "ctrlKey")));
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$53, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "altKey")))) {
              return _M0FP36vectie14moondesk_2dweb6bridge7missing;
            }
            const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key"), "toLowerCase", []);
            const _p$54 = "s";
            const _p$55 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$20, _p$54);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$55)) {
              const _p$56 = ".wiki-document-viewer";
              const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge4call(item_2003, "closest", [_p$56]);
              const _p$57 = "[data-markdown-action=\"save\"]";
              const v_save = _M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$21, "querySelector", [_p$57]);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_save)) {
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_save, "click", []);
              }
              return _M0FP36vectie14moondesk_2dweb6bridge7missing;
            }
            const _p$56 = "bold";
            const _tmp$21 = { _0: "b", _1: _p$56 };
            const _p$57 = "italic";
            const _tmp$22 = { _0: "i", _1: _p$57 };
            const _p$58 = "link";
            const v_command = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$21, _tmp$22, { _0: "k", _1: _p$58 }], 3)), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key"), "toLowerCase", [])));
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_command)) {
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
              _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_apply, [v_command]);
            }
            return _M0FP36vectie14moondesk_2dweb6bridge7missing;
          };
          _M0FP36vectie14moondesk_2dweb6bridge4call(item_2003, "addEventListener", [_p$51, _p$52]);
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
  v_enhance_document_editors.val = _p$2;
  v_editors.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("WeakSet"), []);
  const _p$3 = "H";
  const _tmp = { _0: "heading", _1: _p$3 };
  const _p$4 = "B";
  const _tmp$2 = { _0: "bold", _1: _p$4 };
  const _p$5 = "I";
  const _tmp$3 = { _0: "italic", _1: _p$5 };
  const _p$6 = "<path d=\"M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2\"/>";
  const _tmp$4 = { _0: "link", _1: _p$6 };
  const _p$7 = "<path d=\"M9 6h12M9 12h12M9 18h12\"/><circle cx=\"4\" cy=\"6\" r=\"1\"/><circle cx=\"4\" cy=\"12\" r=\"1\"/><circle cx=\"4\" cy=\"18\" r=\"1\"/>";
  const _tmp$5 = { _0: "list", _1: _p$7 };
  const _p$8 = "1.";
  const _tmp$6 = { _0: "ordered", _1: _p$8 };
  const _p$9 = "<path d=\"m3 6 2 2 3-4M11 6h10M3 12h4v4H3zM11 14h10M11 20h10\"/>";
  const _tmp$7 = { _0: "checklist", _1: _p$9 };
  const _p$10 = "<path d=\"M4 5h6v7H4zM4 12c0 4 2 6 6 6M14 5h6v7h-6zM14 12c0 4 2 6 6 6\"/>";
  const _tmp$8 = { _0: "quote", _1: _p$10 };
  const _p$11 = "<path d=\"m8 5-7 7 7 7M16 5l7 7-7 7\"/>";
  const _tmp$9 = { _0: "code", _1: _p$11 };
  const _p$12 = "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M3 9h18M3 15h18M10 3v18\"/>";
  v_format_glyphs.val = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, { _0: "table", _1: _p$12 }], 10));
  const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge4kind(_M0FP36vectie14moondesk_2dweb6bridge6global("document"));
  const _p$14 = "undefined";
  const _p$15 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_p$13, _p$14);
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$15)) {
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6global("MutationObserver");
    const _p$16 = (v_records) => {
      const _p$17 = (v_record) => {
        const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "addedNodes")])]));
        const _p$18 = (v_node) => {
          const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "nodeType"), 1);
          return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$19, () => {
            const _p$20 = "textarea.markdown-editor";
            return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge10method__if(v_node, "matches", [_p$20]), () => {
              const _p$21 = "textarea.markdown-editor";
              return _M0FP36vectie14moondesk_2dweb6bridge10method__if(v_node, "querySelector", [_p$21]);
            });
          });
        };
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "some", [_p$18]);
      };
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_records, "some", [_p$17]))) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_enhance_document_editors.val, []);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_observer = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$10, [_p$16]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_observer, "observe", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "documentElement"), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "childList", _1: true }, { _0: "subtree", _1: true }], 2))]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_enhance_document_editors.val, []);
  }
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "formatMarkdownSelection", _1: v_format_markdown_selection.val }, { _0: "enhanceDocumentEditors", _1: v_enhance_document_editors.val }], 2));
}

const deskModule = _M0FP36vectie14moondesk_2dweb30document__editing__runtime__js10initialize({});
export const formatMarkdownSelection = deskModule["formatMarkdownSelection"];
export const enhanceDocumentEditors = deskModule["enhanceDocumentEditors"];
