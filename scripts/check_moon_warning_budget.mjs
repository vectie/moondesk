// Generated from ui/desk-web/check_moon_warning_budget_mjs/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "node:child_process"
import * as deskImport1 from "node:fs"
import * as deskImport2 from "node:path"
import * as deskImport3 from "node:url"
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
var _M0MP319moonbit_2dcommunity7rabbita2js7Error__9wrap__ffi = (op, on_ok, on_error) => { try { on_ok(op()); } catch (e) { on_error(e); } };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value9undefined = () => undefined;
function _M0TPB8MutLocalGRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__EE(param0) {
  this.val = param0;
}
function _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok.prototype.$tag = 1;
function _M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__.prototype.$tag = 0;
function _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok.prototype.$tag = 1;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok.prototype.$tag = 1;
function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None() {}
_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__ = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None();
function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some.prototype.$tag = 1;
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value4castGORP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
  return self;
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
function _M0MP319moonbit_2dcommunity7rabbita2js7Error__12wrap_2einnerGORP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok) {
  const res = new _M0TPB8MutLocalGRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__EE(new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(_M0MP319moonbit_2dcommunity7rabbita2js5Value9undefined()));
  _M0MP319moonbit_2dcommunity7rabbita2js7Error__9wrap__ffi(op, (v) => {
    res.val = new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(v);
  }, (e) => {
    res.val = new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(new _M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__(e));
  });
  const _bind = res.val;
  if (_bind.$tag === 1) {
    const _Ok = _bind;
    const _v = _Ok._0;
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(map_ok(_v));
  } else {
    const _Err = _bind;
    const _e = _Err._0;
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(_e);
  }
}
function _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGORP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok$46$opt) {
  let map_ok;
  if (map_ok$46$opt === undefined) {
    map_ok = _M0MP319moonbit_2dcommunity7rabbita2js5Value4castGORP319moonbit_2dcommunity7rabbita2js5ValueE;
  } else {
    const _Some = map_ok$46$opt;
    map_ok = _Some;
  }
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__12wrap_2einnerGORP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok);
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
function _M0FP36vectie14moondesk_2dweb6bridge8or__else(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge7present(item) ? item : f();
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
function _M0FP36vectie14moondesk_2dweb6bridge7attempt(action) {
  let result;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGORP319moonbit_2dcommunity7rabbita2js5ValueE(() => {
        const _p$2 = action();
        return _p$2;
      }, undefined);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        result = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    const _Error_ = _try_err;
    const _cause = _Error_._0;
    return new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(_cause);
  }
  return new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok(result);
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
function _M0FP36vectie14moondesk_2dweb33check__moon__warning__budget__mjs10initialize(bindings) {
  const v_diagnostics = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = (v_output) => {
    const v_rows = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$3 = "\\r?\\n";
    const _p$4 = "";
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_output, "split", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$3, _p$4])]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$2) {
        const item_503 = _bind$3[_];
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
          const v_value = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [item_503]);
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_value, "$message_type");
          const _p$5 = "diagnostic";
          const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$5);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$6, () => {
            const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_value, "level");
            const _p$7 = "warning";
            const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$7);
            return _p$8;
          }))) {
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_rows, "push", [v_value]);
          }
          return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
        });
        if (_bind$4.$tag === 1) {
          const _Ok = _bind$4;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            return _result;
          }
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return v_rows;
  };
  v_diagnostics.val = _p$2;
  const v_script_root = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path"), "dirname", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "fileURLToPath"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "meta"), "url")])]);
  const v_repo_root = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path"), "dirname", [v_script_root]);
  const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path");
  const _p$3 = "moon-warning-budget.json";
  const v_budget_path = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "join", [v_script_root, _p$3]);
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "readFileSync");
  const _p$4 = "utf8";
  const v_budget = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "parse", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [v_budget_path, _p$4])]);
  const v_moon = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("process"), "env"), "MOON"), () => {
    const _p$5 = "moon";
    return _p$5;
  });
  let v_failed = false;
  const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "entries", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_budget, "targets")]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$2) {
      const item_813 = _bind$3[_];
      _L: {
        const v_name = _M0FP36vectie14moondesk_2dweb6bridge3get(item_813, "0");
        const v_expected = _M0FP36vectie14moondesk_2dweb6bridge3get(item_813, "1");
        const v_cwd = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        v_cwd.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path"), "resolve", [v_repo_root, _M0FP36vectie14moondesk_2dweb6bridge3get(v_expected, "cwd")]);
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "spawnSync");
        const _p$5 = "check";
        const _p$6 = "--target";
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_expected, "target");
        const _p$7 = "--warn-list";
        const _p$8 = "+unnecessary_annotation";
        const _p$9 = "--deny-warn";
        const _p$10 = "--output-json";
        const _p$11 = "--diagnostic-limit";
        const _p$12 = "2000";
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$5, _p$6, _tmp$6, _p$7, _p$8, _p$9, _p$10, _p$11, _p$12]);
        const _tmp$8 = { _0: "cwd", _1: v_cwd.val };
        const _p$13 = "utf8";
        const v_result = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [v_moon, _tmp$7, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, { _0: "encoding", _1: _p$13 }], 2))]);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_result, "error"), () => {
          const _p$14 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_result, "status"), 0);
          return _p$14;
        }))) {
          v_failed = true;
          v_failed;
          const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("console");
          const _p$14 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_name)}: moon check failed`;
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "error", [_p$14]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("console"), "error", [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_result, "error"), "message"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_result, "stderr")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_result, "stdout"))]);
          break _L;
        }
        const _tmp$9 = v_diagnostics.val;
        const _p$14 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_result, "stdout"))}\n${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_result, "stderr"))}`;
        const v_rows = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$14]);
        const v_actual_codes = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "create", [_M0FP36vectie14moondesk_2dweb6bridge11null__value]);
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_rows);
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$10 = 0;
        while (true) {
          const _$2 = _tmp$10;
          if (_$2 < _bind$5) {
            const item_1474 = _bind$6[_$2];
            const v_code = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge3get(item_1474, "error_code")]);
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_actual_codes, _M0FP36vectie14moondesk_2dweb6bridge4text(v_code), _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_actual_codes, _M0FP36vectie14moondesk_2dweb6bridge4text(v_code)), () => 0), 1));
            _tmp$10 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const v_regressions = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "entries", [v_actual_codes]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$11 = 0;
        while (true) {
          const _$2 = _tmp$11;
          if (_$2 < _bind$8) {
            const item_1624 = _bind$9[_$2];
            const v_code = _M0FP36vectie14moondesk_2dweb6bridge3get(item_1624, "0");
            const v_count = _M0FP36vectie14moondesk_2dweb6bridge3get(item_1624, "1");
            const v_limit = _M0FP36vectie14moondesk_2dweb6bridge8or__else(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_expected, "codes"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_code)), () => 0);
            const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_count, v_limit, ">");
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$15)) {
              const _p$16 = `warning ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_code)}: ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_count)} > ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_limit)}`;
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_regressions, "push", [_p$16]);
            }
            _tmp$11 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rows, "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_expected, "total"), ">");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$15)) {
          const _p$16 = `total: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rows, "length"))} > ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_expected, "total"))}`;
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_regressions, "push", [_p$16]);
        }
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_regressions, "length"), 0, ">");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$16)) {
          v_failed = true;
          v_failed;
          const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6global("console");
          const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge4text(v_name);
          const _p$17 = ", ";
          const _p$18 = `${_tmp$13}: warning budget regressed (${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(v_regressions, "join", [_p$17]))})`;
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "error", [_p$18]);
        } else {
          const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_expected, "total")) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rows, "length"));
          const v_improvement = _p$17;
          const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6global("console");
          const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge4text(v_name);
          const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rows, "length"));
          const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_expected, "total"));
          let _tmp$16;
          const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_improvement, 0, ">");
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$18)) {
            const _p$19 = ` (${_M0FP36vectie14moondesk_2dweb6bridge4text(v_improvement)} below budget)`;
            _tmp$16 = _p$19;
          } else {
            const _p$19 = "";
            _tmp$16 = _p$19;
          }
          const _p$19 = `${_tmp$13}: ${_tmp$14}/${_tmp$15} warnings${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$16)}`;
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "log", [_p$19]);
        }
        break _L;
      }
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_failed)) {
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("process"), "exit", [1]);
  }
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moondesk_2dweb33check__moon__warning__budget__mjs10initialize({meta: import.meta, "spawnSync": deskImport0["spawnSync"], "readFileSync": deskImport1["readFileSync"], "path": deskImport2["default"], "fileURLToPath": deskImport3["fileURLToPath"]});
