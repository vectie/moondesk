// Generated from ui/desk-web/source_code_outline_js/module.mbt by scripts/build-web.mbtx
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
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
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
function _M0FP36vectie14moondesk_2dweb25source__code__outline__js10initialize(_bindings) {
  const v_code_outline = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p = (v_text, v_language) => {
    const v_entries = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _p$2 = "MoonBit";
    const _p$3 = "JavaScript";
    const _p$4 = "TypeScript";
    const _p$5 = "Python";
    const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$2, _p$3, _p$4, _p$5]), "includes", [v_language]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$6)) {
      return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "supported", _1: false }, { _0: "entries", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) }], 2));
    }
    const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_text, "length"), 120000, ">");
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
      const _tmp = { _0: "supported", _1: true };
      const _tmp$2 = { _0: "entries", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) };
      const _p$8 = "Code outline unavailable above 120,000 UTF-16 characters";
      return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, { _0: "unavailable", _1: _p$8 }], 3));
    }
    const _p$8 = "";
    const v_chars = _M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "split", [_p$8]);
    const _p$9 = "";
    const v_quote = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$9);
    let v_block = false;
    let v_line_comment = false;
    const _p$10 = "";
    const v_last_token = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$10);
    const _p$11 = "JavaScript";
    const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_language, _p$11);
    const v_javascript = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$12, () => {
      const _p$13 = "TypeScript";
      const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_language, _p$13);
      return _p$14;
    });
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Set");
    const _p$13 = "";
    const _p$14 = "=";
    const _p$15 = "(";
    const _p$16 = "[";
    const _p$17 = "{";
    const _p$18 = ",";
    const _p$19 = ":";
    const _p$20 = ";";
    const _p$21 = "!";
    const _p$22 = "?";
    const _p$23 = "&";
    const _p$24 = "|";
    const _p$25 = "+";
    const _p$26 = "-";
    const _p$27 = "*";
    const _p$28 = "%";
    const _p$29 = "^";
    const _p$30 = "~";
    const _p$31 = "<";
    const _p$32 = ">";
    const _p$33 = "return";
    const _p$34 = "throw";
    const _p$35 = "case";
    const _p$36 = "delete";
    const _p$37 = "void";
    const _p$38 = "typeof";
    const _p$39 = "instanceof";
    const _p$40 = "in";
    const _p$41 = "of";
    const _p$42 = "yield";
    const _p$43 = "await";
    const v_expression_start = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_M0FP36vectie14moondesk_2dweb6bridge4list([_p$13, _p$14, _p$15, _p$16, _p$17, _p$18, _p$19, _p$20, _p$21, _p$22, _p$23, _p$24, _p$25, _p$26, _p$27, _p$28, _p$29, _p$30, _p$31, _p$32, _p$33, _p$34, _p$35, _p$36, _p$37, _p$38, _p$39, _p$40, _p$41, _p$42, _p$43])]);
    const _p$44 = (v_i) => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_chars, _M0FP36vectie14moondesk_2dweb6bridge4text(v_i));
      const _p$45 = "\n";
      const _p$46 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$45);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$46, () => {
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_chars, _M0FP36vectie14moondesk_2dweb6bridge4text(v_i));
        const _p$47 = "\r";
        const _p$48 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$47);
        return _p$48;
      }))) {
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4text(v_i);
        const _p$47 = " ";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_chars, _tmp$3, _p$47);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_blank = _p$44;
    const v_i = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    while (true) {
      const _p$45 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_i.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, "length"), "<");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$45)) {
        const v_c = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_i.val));
        const v_next = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_i.val, 1)));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_line_comment)) {
          const _p$46 = "\n";
          const _p$47 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_c, _p$46);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$47)) {
            v_line_comment = false;
            v_line_comment;
          } else {
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_blank, [v_i.val]);
          }
          v_i.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_i.val, 1);
          v_i.val;
          continue;
        }
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_block)) {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_blank, [v_i.val]);
          const _p$46 = "*";
          const _p$47 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_c, _p$46);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$47, () => {
            const _p$48 = "/";
            const _p$49 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_next, _p$48);
            return _p$49;
          }))) {
            v_i.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_i.val, 1);
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_blank, [v_i.val]);
            v_block = false;
            v_block;
          }
          v_i.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_i.val, 1);
          v_i.val;
          continue;
        }
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_quote.val)) {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_blank, [v_i.val]);
          const _p$46 = "\\";
          const _p$47 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_c, _p$46);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$47)) {
            const _p$48 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3add(v_i.val, 1), _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, "length"), "<");
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$48)) {
              v_i.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_i.val, 1);
              _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_blank, [v_i.val]);
            }
            v_i.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_i.val, 1);
            v_i.val;
            continue;
          }
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "startsWith", [v_quote.val, v_i.val]))) {
            let v_j = 1;
            while (true) {
              const _p$48 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_j, _M0FP36vectie14moondesk_2dweb6bridge3get(v_quote.val, "length"), "<");
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$48)) {
                _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_blank, [_M0FP36vectie14moondesk_2dweb6bridge3add(v_i.val, v_j)]);
                v_j = _M0FP36vectie14moondesk_2dweb6bridge3add(v_j, 1);
                v_j;
                continue;
              } else {
                break;
              }
            }
            const _tmp$2 = v_i.val;
            const _p$48 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_quote.val, "length")) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
            v_i.val = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$2, _p$48);
            v_i.val;
            const _p$49 = "";
            v_quote.val = _p$49;
            v_quote.val;
            const _p$50 = "literal";
            v_last_token.val = _p$50;
            v_last_token.val;
          }
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_javascript, () => {
            const _p$48 = "\n";
            const _p$49 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_c, _p$48);
            return _p$49;
          }), () => {
            const _tmp$2 = v_quote.val;
            const _p$48 = "`";
            const _p$49 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$48);
            return _p$49;
          }))) {
            const _p$48 = "";
            v_quote.val = _p$48;
            v_quote.val;
            const _p$49 = "";
            v_last_token.val = _p$49;
            v_last_token.val;
          }
          v_i.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_i.val, 1);
          v_i.val;
          continue;
        }
        const _p$46 = "Python";
        const _p$47 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_language, _p$46);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$47, () => {
          const _p$48 = "#";
          const _p$49 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_c, _p$48);
          return _p$49;
        }), () => {
          const _p$48 = "Python";
          const _p$49 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_language, _p$48);
          return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$49, () => {
            const _p$50 = "/";
            const _p$51 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_c, _p$50);
            return _p$51;
          }), () => {
            const _p$50 = "/";
            const _p$51 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_next, _p$50);
            return _p$51;
          });
        }))) {
          v_line_comment = true;
          v_line_comment;
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_blank, [v_i.val]);
          v_i.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_i.val, 1);
          v_i.val;
          continue;
        }
        const _p$48 = "Python";
        const _p$49 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_language, _p$48);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$49, () => {
          const _p$50 = "/";
          const _p$51 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_c, _p$50);
          return _p$51;
        }), () => {
          const _p$50 = "*";
          const _p$51 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_next, _p$50);
          return _p$51;
        }))) {
          v_block = true;
          v_block;
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_blank, [v_i.val]);
          v_i.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_i.val, 1);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_blank, [v_i.val]);
          v_i.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_i.val, 1);
          v_i.val;
          continue;
        }
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_javascript, () => {
          const _p$50 = "/";
          const _p$51 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_c, _p$50);
          return _p$51;
        }), () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_expression_start, "has", [v_last_token.val])))) {
          const v_end = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge3add(v_i.val, 1));
          const v_character_class = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
          while (true) {
            const _p$50 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_end.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, "length"), "<");
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$50, () => {
              const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_end.val));
              const _p$51 = "\n";
              const _p$52 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$51);
              return _p$52;
            }), () => {
              const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_end.val));
              const _p$51 = "\r";
              const _p$52 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$51);
              return _p$52;
            }))) {
              const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_end.val));
              const _p$51 = "\\";
              const _p$52 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$51);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$52)) {
                const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_end.val, 1)));
                const _p$53 = "\n";
                const _p$54 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$53);
                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$54, () => {
                  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_end.val, 1)));
                  const _p$55 = "\r";
                  const _p$56 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$55);
                  return _p$56;
                }))) {
                  v_end.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_end.val, 1);
                  v_end.val;
                }
                v_end.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_end.val, 1);
                v_end.val;
                v_i.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_i.val, 1);
                v_i.val;
                continue;
              }
              const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_end.val));
              const _p$53 = "[";
              const _p$54 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$53);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$54)) {
                v_character_class.val = true;
                v_character_class.val;
              } else {
                const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_end.val));
                const _p$55 = "]";
                const _p$56 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$55);
                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$56)) {
                  v_character_class.val = false;
                  v_character_class.val;
                } else {
                  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_end.val));
                  const _p$57 = "/";
                  const _p$58 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$5, _p$57);
                  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$58, () => {
                    const _p$59 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_character_class.val);
                    return _p$59;
                  }))) {
                    v_end.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_end.val, 1);
                    v_end.val;
                    while (true) {
                      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
                      const _p$59 = "[A-Za-z]";
                      const _p$60 = "";
                      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_p$59, _p$60]), "test", [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(v_end.val)), () => {
                        const _p$61 = "";
                        return _p$61;
                      })]))) {
                        v_end.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_end.val, 1);
                        v_end.val;
                        continue;
                      } else {
                        break;
                      }
                    }
                    break;
                  }
                }
              }
              v_end.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_end.val, 1);
              v_end.val;
              continue;
            } else {
              break;
            }
          }
          v_end.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "min", [v_end.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, "length")]);
          v_end.val;
          let v_j = v_i.val;
          while (true) {
            const _p$50 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_j, v_end.val, "<");
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$50)) {
              _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_blank, [v_j]);
              v_j = _M0FP36vectie14moondesk_2dweb6bridge3add(v_j, 1);
              v_j;
              continue;
            } else {
              break;
            }
          }
          const _p$50 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_end.val) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
          v_i.val = _p$50;
          v_i.val;
          const _p$51 = "literal";
          v_last_token.val = _p$51;
          v_last_token.val;
          v_i.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_i.val, 1);
          v_i.val;
          continue;
        }
        const _p$50 = "\"";
        const _p$51 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_c, _p$50);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$51, () => {
          const _p$52 = "'";
          const _p$53 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_c, _p$52);
          return _p$53;
        }), () => {
          const _p$52 = "`";
          const _p$53 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_c, _p$52);
          return _p$53;
        }))) {
          let _tmp$2;
          const _p$52 = "Python";
          const _p$53 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_language, _p$52);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$53, () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "startsWith", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_c, "repeat", [3]), v_i.val])))) {
            _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_c, "repeat", [3]);
          } else {
            _tmp$2 = v_c;
          }
          v_quote.val = _tmp$2;
          v_quote.val;
          let v_j = 0;
          while (true) {
            const _p$54 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_j, _M0FP36vectie14moondesk_2dweb6bridge3get(v_quote.val, "length"), "<");
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$54)) {
              _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_blank, [_M0FP36vectie14moondesk_2dweb6bridge3add(v_i.val, v_j)]);
              v_j = _M0FP36vectie14moondesk_2dweb6bridge3add(v_j, 1);
              v_j;
              continue;
            } else {
              break;
            }
          }
          const _tmp$3 = v_i.val;
          const _p$54 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_quote.val, "length")) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
          v_i.val = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$3, _p$54);
          v_i.val;
          v_i.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_i.val, 1);
          v_i.val;
          continue;
        }
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$52 = "\\s";
        const _p$53 = "";
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$52, _p$53]), "test", [v_c]))) {
          v_i.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_i.val, 1);
          v_i.val;
          continue;
        }
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$54 = "[A-Za-z_$0-9]";
        const _p$55 = "";
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$54, _p$55]), "test", [v_c]))) {
          const v_start = v_i.val;
          while (true) {
            const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
            const _p$56 = "[\\w$]";
            const _p$57 = "";
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$56, _p$57]), "test", [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_i.val, 1))), () => {
              const _p$58 = "";
              return _p$58;
            })]))) {
              v_i.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_i.val, 1);
              v_i.val;
              continue;
            } else {
              break;
            }
          }
          v_last_token.val = _M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "slice", [v_start, _M0FP36vectie14moondesk_2dweb6bridge3add(v_i.val, 1)]);
          v_last_token.val;
        } else {
          const _p$56 = "+";
          const _p$57 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_c, _p$56);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$57, () => {
            const _p$58 = "-";
            const _p$59 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_c, _p$58);
            return _p$59;
          }), () => {
            const _p$58 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_next, v_c);
            return _p$58;
          }))) {
            v_last_token.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_c, v_c);
            v_last_token.val;
            v_i.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_i.val, 1);
            v_i.val;
          } else {
            v_last_token.val = v_c;
            v_last_token.val;
          }
        }
        v_i.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_i.val, 1);
        v_i.val;
        continue;
      } else {
        break;
      }
    }
    const _p$45 = "[A-Za-z_$][\\w$]*";
    const v_identifier = _p$45;
    let v_pattern;
    const _p$46 = "Python";
    const _p$47 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_language, _p$46);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$47)) {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$48 = `^\\s*(?:async\\s+)?(def|class)\\s+(${_M0FP36vectie14moondesk_2dweb6bridge4text(v_identifier)})`;
      v_pattern = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$48]);
    } else {
      const _p$48 = "MoonBit";
      const _p$49 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_language, _p$48);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$49)) {
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$50 = `^\\s*(?:(?:pub(?:\\([^)]*\\))?|priv|async)\\s+)*(fn|struct|enum|trait|type|suberror|let|const)\\s+(${_M0FP36vectie14moondesk_2dweb6bridge4text(v_identifier)}(?:::(?:${_M0FP36vectie14moondesk_2dweb6bridge4text(v_identifier)}))?)`;
        v_pattern = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$50]);
      } else {
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$50 = `^\\s*(?:(?:export|default|declare|abstract|async)\\s+)*(function|class|interface|enum|type|const|let|var)\\s+(\\*?\\s*${_M0FP36vectie14moondesk_2dweb6bridge4text(v_identifier)})`;
        v_pattern = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$50]);
      }
    }
    v_entries.val = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    let v_offset = 0;
    const _p$48 = "";
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_chars, "join", [_p$48]);
    const _p$49 = "\n";
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "split", [_p$49]), "entries", []));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_3971 = _bind$3[_];
        const v_index = _M0FP36vectie14moondesk_2dweb6bridge3get(item_3971, "0");
        const v_line = _M0FP36vectie14moondesk_2dweb6bridge3get(item_3971, "1");
        const v_match = _M0FP36vectie14moondesk_2dweb6bridge4call(v_pattern, "exec", [v_line]);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_match)) {
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_match, _M0FP36vectie14moondesk_2dweb6bridge4text(2));
          const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$50 = "^\\*?\\s*";
          const _p$51 = "";
          const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$50, _p$51]);
          const _p$52 = "";
          const v_name = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "replace", [_tmp$6, _p$52]);
          const v_start = _M0FP36vectie14moondesk_2dweb6bridge3add(v_offset, _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_match, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "lastIndexOf", [v_name]));
          const _tmp$7 = v_entries.val;
          const _tmp$8 = { _0: "name", _1: v_name };
          const _tmp$9 = { _0: "kind", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_match, _M0FP36vectie14moondesk_2dweb6bridge4text(1)) };
          const _tmp$10 = { _0: "line", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(v_index, 1) };
          const _p$53 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_start) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_offset);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "push", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, _tmp$9, _tmp$10, { _0: "column", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(_p$53, 1) }, { _0: "start", _1: v_start }, { _0: "end", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(v_start, _M0FP36vectie14moondesk_2dweb6bridge3get(v_name, "length")) }], 6))]);
        }
        v_offset = _M0FP36vectie14moondesk_2dweb6bridge3add(v_offset, _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_line, "length"), 1));
        v_offset;
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "supported", _1: true }, { _0: "entries", _1: v_entries.val }], 2));
  };
  v_code_outline.val = _p;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "codeOutline", _1: v_code_outline.val }], 1));
}

const deskModule = _M0FP36vectie14moondesk_2dweb25source__code__outline__js10initialize({});
export const codeOutline = deskModule["codeOutline"];
