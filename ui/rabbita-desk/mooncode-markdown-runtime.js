// Generated from ui/desk-web/mooncode_markdown_runtime_js/module.mbt by scripts/build-web.mbtx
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
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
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
function $i64_trunc_f64(a) {
  if (Number.isNaN(a)) return 0n;
  if (a >= 9223372036854775807) return 9223372036854775807n;
  if (a <= -9223372036854775808) return 9223372036854775808n;
  return BigInt.asUintN(64, BigInt(Math.trunc(a)));
}
function $f64_convert_i32_u(a) {
  return a < 0 ? a + 4294967296.0 : a + 0.0;
}
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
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
var _M0FP36vectie14moondesk_2dweb31mooncode__markdown__runtime__js27mooncode__copy__code__labelN5tupleS136 = { _0: "code.copied_answer", _1: "code.copied_code_aria" };
var _M0FP36vectie14moondesk_2dweb31mooncode__markdown__runtime__js27mooncode__copy__code__labelN5tupleS137 = { _0: "code.copy_answer", _1: "code.copy_code_aria" };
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
function _M0FP36vectie14moondesk_2dweb6bridge7attempt(action) {
  let result;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGORP319moonbit_2dcommunity7rabbita2js5ValueE(() => {
        const _p = action();
        return _p;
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
function _M0FP36vectie14moondesk_2dweb6bridge4bits(a) {
  return Number(BigInt.asIntN(32, $i64_trunc_f64(_M0FP36vectie14moondesk_2dweb6bridge6number(a)))) | 0;
}
function _M0FP36vectie14moondesk_2dweb6bridge15unsigned__shift(a, b) {
  const _p = $f64_convert_i32_u(_M0FP36vectie14moondesk_2dweb6bridge4bits(a) >>> (_M0FP36vectie14moondesk_2dweb6bridge4bits(b) & 31) | 0);
  return _p;
}
function _M0FP36vectie14moondesk_2dweb20workspace__observers14in__transcript(target) {
  const element = _M0FP36vectie14moondesk_2dweb6bridge7present(_M0FP36vectie14moondesk_2dweb6bridge3get(target, "closest")) ? target : _M0FP36vectie14moondesk_2dweb6bridge3get(target, "parentElement");
  const _p = ".mooncode-transcript-list";
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge10method__if(element, "closest", [_p]));
}
function _M0FP36vectie14moondesk_2dweb31mooncode__markdown__runtime__js27mooncode__copy__code__labelN5labelS135(key, fallback) {
  const i18n = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "MoonSuiteI18n");
  const text = _M0FP36vectie14moondesk_2dweb6bridge10method__if(i18n, "message", [key]);
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(text) && !_M0FP36vectie14moondesk_2dweb6bridge5equal(text, key) ? text : fallback;
}
function _M0FP36vectie14moondesk_2dweb31mooncode__markdown__runtime__js27mooncode__copy__code__label(button, copied) {
  const keys = copied ? _M0FP36vectie14moondesk_2dweb31mooncode__markdown__runtime__js27mooncode__copy__code__labelN5tupleS136 : _M0FP36vectie14moondesk_2dweb31mooncode__markdown__runtime__js27mooncode__copy__code__labelN5tupleS137;
  const dataset = _M0FP36vectie14moondesk_2dweb6bridge3get(button, "dataset");
  const _p = keys._0;
  _M0FP36vectie14moondesk_2dweb6bridge3put(dataset, "i18n", _p);
  const _p$2 = keys._1;
  _M0FP36vectie14moondesk_2dweb6bridge3put(dataset, "i18nAriaLabel", _p$2);
  const _p$3 = "aria-label";
  _M0FP36vectie14moondesk_2dweb6bridge4call(button, "setAttribute", [_p$3, _M0FP36vectie14moondesk_2dweb31mooncode__markdown__runtime__js27mooncode__copy__code__labelN5labelS135(keys._1, copied ? "Copied code" : "Copy code")]);
  _M0FP36vectie14moondesk_2dweb6bridge3put(button, "textContent", _M0FP36vectie14moondesk_2dweb31mooncode__markdown__runtime__js27mooncode__copy__code__labelN5labelS135(keys._0, copied ? "Copied" : "Copy"));
}
function _M0FP36vectie14moondesk_2dweb31mooncode__markdown__runtime__js10initialize(bindings) {
  const v_installed = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_rendered_sources = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_preview_timers = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_outlines = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_markdown_style = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_book_reference = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_safe_link = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_local_book_route = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_append_inline = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_copy_text = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_code_block = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_is_table_divider = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_table_row = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_starts_block = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_render_blocks = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_heading_i_ds = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_markdown_line_offset = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_reveal_editor_heading = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_navigate_heading = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_install_document_outline = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_sync_active_section = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_link_report_numbers = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_readers = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_resume_reading = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_render_source = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_render_pending = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_install_moon_code_markdown_runtime = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p = (v_value, v_context) => {
    const v_path = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "workspace"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$2, () => {
      const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "path"));
      return _p$3;
    }))) {
      const _p$3 = "";
      return _p$3;
    }
    const v_href = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(v_value, () => {
      const _p$3 = "";
      return _p$3;
    })]), "trim", []);
    const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_href);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$3, () => {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$4 = "^[a-z][a-z0-9+.-]*:";
      const _p$5 = "i";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$4, _p$5]), "test", [v_href]);
    }), () => {
      const _p$4 = "/";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(v_href, "startsWith", [_p$4]);
    }), () => {
      const _p$4 = "#";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(v_href, "startsWith", [_p$4]);
    }), () => {
      const _p$4 = "\\";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(v_href, "includes", [_p$4]);
    }))) {
      const _p$4 = "";
      return _p$4;
    }
    const _p$4 = "#";
    const group_3032 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_href, "split", [_p$4, 2]);
    const v_filename = _M0FP36vectie14moondesk_2dweb6bridge3get(group_3032, "0");
    const v_fragment = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(_M0FP36vectie14moondesk_2dweb6bridge3get(group_3032, "1"), () => {
      const _p$5 = "";
      return _p$5;
    });
    const v_decoded = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
      v_decoded.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("decodeURIComponent"), [v_filename]);
      v_decoded.val;
      return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
    });
    if (_bind.$tag === 1) {
      const _Ok = _bind;
      const _x = _Ok._0;
      if (_x.$tag === 1) {
        const _Some = _x;
        const _result = _Some._0;
        return _result;
      }
    } else {
      const _p$5 = "";
      return _p$5;
    }
    const _tmp = v_decoded.val;
    const _p$5 = "?";
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "includes", [_p$5]), () => {
      const _tmp$2 = v_decoded.val;
      const _p$6 = "\u0000";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "includes", [_p$6]);
    }), () => {
      const _tmp$2 = v_decoded.val;
      const _p$6 = "\\";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "includes", [_p$6]);
    }))) {
      const _p$6 = "";
      return _p$6;
    }
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "path");
    const _p$6 = "/";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "split", [_p$6]);
    const _p$7 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
    const v_parts = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "slice", [0, _p$7]);
    const _tmp$4 = v_decoded.val;
    const _p$8 = "/";
    const _bind$2 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "split", [_p$8]));
    const _bind$3 = _bind$2.len;
    const _bind$4 = _bind$2.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$3) {
        const item_3308 = _bind$4[_];
        _L: {
          const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(item_3308);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$9, () => {
            const _p$10 = ".";
            const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(item_3308, _p$10);
            return _p$11;
          }))) {
            break _L;
          }
          const _p$10 = "..";
          const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(item_3308, _p$10);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$11)) {
            const _p$12 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "length"));
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$12)) {
              const _p$13 = "";
              return _p$13;
            }
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_parts, "pop", []);
          } else {
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_parts, "push", [item_3308]);
          }
          break _L;
        }
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$9 = "/";
    v_path.val = _M0FP36vectie14moondesk_2dweb6bridge4call(v_parts, "join", [_p$9]);
    const v_query = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URLSearchParams"), [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workspace", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "workspace") }, { _0: "path", _1: v_path.val }], 2))]);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$10 = "\\.(?:png|jpe?g|gif|webp|svg)$";
    const _p$11 = "i";
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_p$10, _p$11]), "test", [v_path.val]))) {
      const _p$12 = `/api/workspaces/${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("encodeURIComponent"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "workspace")]))}/raw?path=${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("encodeURIComponent"), [v_path.val]))}`;
      return _p$12;
    }
    const _p$12 = "activity";
    let _tmp$7;
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$13 = "\\.(?:pptd|page|json|ya?ml|txt)$";
    const _p$14 = "i";
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$8, [_p$13, _p$14]), "test", [v_path.val]))) {
      const _p$15 = "code";
      _tmp$7 = _p$15;
    } else {
      const _p$15 = "wiki";
      _tmp$7 = _p$15;
    }
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_query, "set", [_p$12, _tmp$7]);
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge4text(v_query);
    let _tmp$10;
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_fragment)) {
      const _p$15 = "#";
      _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$15, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("encodeURIComponent"), [v_fragment]));
    } else {
      const _p$15 = "";
      _tmp$10 = _p$15;
    }
    const _p$15 = `/?${_tmp$9}${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$10)}`;
    return _p$15;
  };
  v_book_reference.val = _p;
  const _p$2 = (v_value, v_context) => {
    const v_href = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(v_value, () => {
      const _p$3 = "";
      return _p$3;
    })]), "trim", []);
    const v_reference = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_book_reference.val, [v_href, v_context]);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_reference)) {
      return v_reference;
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "workspace"), () => {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$3 = "^[a-z][a-z0-9+.-]*:";
      const _p$4 = "i";
      const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$3, _p$4]), "test", [v_href]));
      return _p$5;
    }), () => {
      const _p$3 = "/";
      const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_href, "startsWith", [_p$3]));
      return _p$4;
    }), () => {
      const _p$3 = "#";
      const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_href, "startsWith", [_p$3]));
      return _p$4;
    }))) {
      const _p$3 = "";
      return _p$3;
    }
    const _p$3 = "/";
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(v_href, "startsWith", [_p$3]), () => {
      const _p$4 = "#";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(v_href, "startsWith", [_p$4]);
    }), () => {
      const _p$4 = "./";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(v_href, "startsWith", [_p$4]);
    }), () => {
      const _p$4 = "../";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(v_href, "startsWith", [_p$4]);
    }))) {
      return v_href;
    }
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
      const v_url = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [v_href]);
      let _tmp;
      const _p$4 = "http:";
      const _p$5 = "https:";
      const _p$6 = "mailto:";
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$4, _p$5, _p$6]), "includes", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_url, "protocol")]))) {
        _tmp = v_href;
      } else {
        const _p$7 = "";
        _tmp = _p$7;
      }
      return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp);
    });
    if (_bind.$tag === 1) {
      const _Ok = _bind;
      const _x = _Ok._0;
      if (_x.$tag === 1) {
        const _Some = _x;
        const _result = _Some._0;
        return _result;
      }
    } else {
      const _p$4 = "";
      return _p$4;
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_safe_link.val = _p$2;
  const _p$3 = (v_href, v_context) => {
    const _p$4 = "/?";
    const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_href, "startsWith", [_p$4]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$5, () => {
      const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "workspace"));
      return _p$6;
    }))) {
      return false;
    }
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("URL");
    const _p$6 = "http://book.local";
    const v_query = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [v_href, _p$6]), "searchParams");
    const _p$7 = "workspace";
    const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(v_query, "get", [_p$7]), _M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "workspace"));
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$8, () => {
      const _p$9 = "wiki";
      const _p$10 = "code";
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$9, _p$10]);
      const _p$11 = "activity";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "includes", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_query, "get", [_p$11])]);
    }), () => {
      const _p$9 = "path";
      const _p$10 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_query, "get", [_p$9]));
      const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$10);
      return _p$11;
    });
  };
  v_local_book_route.val = _p$3;
  const _p$4 = (v_parent, v_source, v_context) => {
    let v_text = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(v_source, () => {
      const _p$5 = "";
      return _p$5;
    })]);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$5 = "(`[^`\\n]+`|\\*\\*[^*\\n]+\\*\\*|\\*[^*\\n]+\\*|~~[^~\\n]+~~|!?\\[[^\\]\\n]*\\]\\([^\\s)]+\\)|https?:\\/\\/[^\\s<]+)";
    const _p$6 = "";
    const v_token = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$5, _p$6]);
    while (true) {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_text)) {
        const v_match = _M0FP36vectie14moondesk_2dweb6bridge4call(v_token, "exec", [v_text]);
        const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_match);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_parent, "append", [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "createTextNode", [v_text])]);
          break;
        }
        const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_match, "index"), 0, ">");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_parent, "append", [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "createTextNode", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "slice", [0, _M0FP36vectie14moondesk_2dweb6bridge3get(v_match, "index")])])]);
        }
        const v_value = _M0FP36vectie14moondesk_2dweb6bridge3get(v_match, _M0FP36vectie14moondesk_2dweb6bridge4text(0));
        const _p$9 = "`";
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_value, "startsWith", [_p$9]))) {
          const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
          const _p$10 = "code";
          const v_code = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "createElement", [_p$10]);
          const _p$11 = "mooncode-inline-code";
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_code, "className", _p$11);
          const _p$12 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_code, "textContent", _M0FP36vectie14moondesk_2dweb6bridge4call(v_value, "slice", [1, _p$12]));
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_parent, "append", [v_code]);
        } else {
          const _p$10 = "**";
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_value, "startsWith", [_p$10]))) {
            const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
            const _p$11 = "strong";
            const v_strong = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "createElement", [_p$11]);
            const _tmp$3 = v_append_inline.val;
            const _p$12 = -_M0FP36vectie14moondesk_2dweb6bridge6number(2);
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [v_strong, _M0FP36vectie14moondesk_2dweb6bridge4call(v_value, "slice", [2, _p$12]), v_context]);
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_parent, "append", [v_strong]);
          } else {
            const _p$11 = "*";
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_value, "startsWith", [_p$11]))) {
              const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
              const _p$12 = "em";
              const v_em = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "createElement", [_p$12]);
              const _tmp$3 = v_append_inline.val;
              const _p$13 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
              _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [v_em, _M0FP36vectie14moondesk_2dweb6bridge4call(v_value, "slice", [1, _p$13]), v_context]);
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_parent, "append", [v_em]);
            } else {
              const _p$12 = "~~";
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_value, "startsWith", [_p$12]))) {
                const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
                const _p$13 = "del";
                const v_deleted = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "createElement", [_p$13]);
                const _tmp$3 = v_append_inline.val;
                const _p$14 = -_M0FP36vectie14moondesk_2dweb6bridge6number(2);
                _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [v_deleted, _M0FP36vectie14moondesk_2dweb6bridge4call(v_value, "slice", [2, _p$14]), v_context]);
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_parent, "append", [v_deleted]);
              } else {
                const _p$13 = "![";
                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_value, "startsWith", [_p$13]))) {
                  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
                  const _p$14 = "^!\\[([^\\]]*)\\]\\(([^)]+)\\)$";
                  const _p$15 = "";
                  const v_parts = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$14, _p$15]), "exec", [v_value]);
                  const v_href = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_book_reference.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, _M0FP36vectie14moondesk_2dweb6bridge4text(2)), v_context]);
                  const _p$16 = "/api/workspaces/";
                  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_href, "startsWith", [_p$16]))) {
                    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
                    const _p$17 = "img";
                    const v_image = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "createElement", [_p$17]);
                    _M0FP36vectie14moondesk_2dweb6bridge3put(v_image, "src", v_href);
                    _M0FP36vectie14moondesk_2dweb6bridge3put(v_image, "alt", _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, _M0FP36vectie14moondesk_2dweb6bridge4text(1)));
                    const _p$18 = "async";
                    _M0FP36vectie14moondesk_2dweb6bridge3put(v_image, "decoding", _p$18);
                    _M0FP36vectie14moondesk_2dweb6bridge4call(v_parent, "append", [v_image]);
                  } else {
                    _M0FP36vectie14moondesk_2dweb6bridge4call(v_parent, "append", [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "createTextNode", [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, _M0FP36vectie14moondesk_2dweb6bridge4text(1)), () => v_value)])]);
                  }
                } else {
                  const _p$14 = "[";
                  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_value, "startsWith", [_p$14]))) {
                    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
                    const _p$15 = "^\\[([^\\]]*)\\]\\(([^)]+)\\)$";
                    const _p$16 = "";
                    const v_parts = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$15, _p$16]), "exec", [v_value]);
                    const v_href = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_safe_link.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, _M0FP36vectie14moondesk_2dweb6bridge4text(2)), v_context]);
                    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_href)) {
                      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
                      const _p$17 = "a";
                      const v_link = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "createElement", [_p$17]);
                      _M0FP36vectie14moondesk_2dweb6bridge3put(v_link, "href", v_href);
                      let _tmp$4;
                      const _p$18 = "#";
                      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(v_href, "startsWith", [_p$18]), () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_book_reference.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, _M0FP36vectie14moondesk_2dweb6bridge4text(2)), v_context])), () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_local_book_route.val, [v_href, v_context])))) {
                        const _p$19 = "_self";
                        _tmp$4 = _p$19;
                      } else {
                        const _p$19 = "_blank";
                        _tmp$4 = _p$19;
                      }
                      _M0FP36vectie14moondesk_2dweb6bridge3put(v_link, "target", _tmp$4);
                      const _p$19 = "noopener noreferrer";
                      _M0FP36vectie14moondesk_2dweb6bridge3put(v_link, "rel", _p$19);
                      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_append_inline.val, [v_link, _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, _M0FP36vectie14moondesk_2dweb6bridge4text(1)), v_context]);
                      _M0FP36vectie14moondesk_2dweb6bridge4call(v_parent, "append", [v_link]);
                    } else {
                      _M0FP36vectie14moondesk_2dweb6bridge4call(v_parent, "append", [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "createTextNode", [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, _M0FP36vectie14moondesk_2dweb6bridge4text(1)), () => v_value)])]);
                    }
                  } else {
                    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
                    const _p$15 = "a";
                    const v_link = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "createElement", [_p$15]);
                    _M0FP36vectie14moondesk_2dweb6bridge3put(v_link, "href", v_value);
                    const _p$16 = "_blank";
                    _M0FP36vectie14moondesk_2dweb6bridge3put(v_link, "target", _p$16);
                    const _p$17 = "noopener noreferrer";
                    _M0FP36vectie14moondesk_2dweb6bridge3put(v_link, "rel", _p$17);
                    _M0FP36vectie14moondesk_2dweb6bridge3put(v_link, "textContent", v_value);
                    _M0FP36vectie14moondesk_2dweb6bridge4call(v_parent, "append", [v_link]);
                  }
                }
              }
            }
          }
        }
        v_text = _M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "slice", [_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_match, "index"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_value, "length"))]);
        v_text;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_append_inline.val = _p$4;
  const _p$5 = (v_value, v_button) => {
    const _p$6 = () => {
      _M0FP36vectie14moondesk_2dweb31mooncode__markdown__runtime__js27mooncode__copy__code__label(v_button, true);
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("setTimeout");
      const _p$7 = () => {
        const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_button, "isConnected"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        }
        _M0FP36vectie14moondesk_2dweb31mooncode__markdown__runtime__js27mooncode__copy__code__label(v_button, false);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_p$7, 1600]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_copied = _p$6;
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("navigator"), "clipboard"), "writeText"))) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("navigator"), "clipboard"), "writeText", [v_value]), "then", [v_copied]);
      const _p$7 = () => _M0FP36vectie14moondesk_2dweb6bridge7missing;
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "catch", [_p$7]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$7 = "textarea";
    const v_field = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "createElement", [_p$7]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_field, "value", v_value);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_field, "style");
    const _p$8 = "fixed";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "position", _p$8);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_field, "style");
    const _p$9 = "0";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "opacity", _p$9);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "body"), "append", [v_field]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_field, "select", []);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$10 = "copy";
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "execCommand", [_p$10]))) {
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_copied, []);
    }
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_field, "remove", []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_copy_text.val = _p$5;
  const _p$6 = (v_language, v_content) => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$7 = "div";
    const v_wrapper = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "createElement", [_p$7]);
    const _p$8 = "mooncode-code-block";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_wrapper, "className", _p$8);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_wrapper, "dataset");
    const _p$9 = "mooncode-code-block";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "testid", _p$9);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$10 = "div";
    const v_toolbar = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "createElement", [_p$10]);
    const _p$11 = "mooncode-code-toolbar";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_toolbar, "className", _p$11);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$12 = "span";
    const v_label = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "createElement", [_p$12]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_label, "textContent", _M0FP36vectie14moondesk_2dweb6bridge11alternative(v_language, () => {
      const _p$13 = "Code";
      return _p$13;
    }));
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$13 = "button";
    const v_copy = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "createElement", [_p$13]);
    const _p$14 = "button";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_copy, "type", _p$14);
    const _p$15 = "mooncode-copy-button";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_copy, "className", _p$15);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_copy, "dataset");
    const _p$16 = "mooncode-copy-code";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$6, "testid", _p$16);
    _M0FP36vectie14moondesk_2dweb31mooncode__markdown__runtime__js27mooncode__copy__code__label(v_copy, false);
    const _p$17 = "click";
    const _p$18 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_copy_text.val, [v_content, v_copy]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_copy, "addEventListener", [_p$17, _p$18]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_toolbar, "append", [v_label, v_copy]);
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$19 = "pre";
    const v_pre = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "createElement", [_p$19]);
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$20 = "code";
    const v_code = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "createElement", [_p$20]);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_language)) {
      const _p$21 = `language-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_language)}`;
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_code, "className", _p$21);
    }
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_code, "textContent", v_content);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_pre, "append", [v_code]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_wrapper, "append", [v_toolbar, v_pre]);
    return v_wrapper;
  };
  v_code_block.val = _p$6;
  const _p$7 = (v_line) => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(v_line, "trim", []);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$8 = "^\\||\\|$";
    const _p$9 = "g";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$8, _p$9]);
    const _p$10 = "";
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "replace", [_tmp$3, _p$10]);
    const _p$11 = "|";
    const v_cells = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "split", [_p$11]);
    const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_cells, "length"), 0, ">");
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$12, () => {
      const _p$13 = (v_cell) => {
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$14 = "^\\s*:?-{3,}:?\\s*$";
        const _p$15 = "";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$14, _p$15]), "test", [v_cell]);
      };
      return _M0FP36vectie14moondesk_2dweb6bridge4call(v_cells, "every", [_p$13]);
    });
  };
  v_is_table_divider.val = _p$7;
  const _p$8 = (v_line, v_cell_tag, v_context) => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = "tr";
    const v_row = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "createElement", [_p$9]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_line, "trim", []);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$10 = "^\\||\\|$";
    const _p$11 = "g";
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$10, _p$11]);
    const _p$12 = "";
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "replace", [_tmp$4, _p$12]);
    const _p$13 = "|";
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "split", [_p$13]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$6 = 0;
    while (true) {
      const _ = _tmp$6;
      if (_ < _bind$2) {
        const item_8957 = _bind$3[_];
        const v_cell = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "createElement", [v_cell_tag]);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_append_inline.val, [v_cell, _M0FP36vectie14moondesk_2dweb6bridge4call(item_8957, "trim", []), v_context]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_row, "append", [v_cell]);
        _tmp$6 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return v_row;
  };
  v_table_row.val = _p$8;
  const _p$9 = (v_lines, v_index) => {
    const v_line = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index)), () => {
      const _p$10 = "";
      return _p$10;
    });
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(v_line, "trim", []);
    const _p$10 = "";
    const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp, _p$10);
    return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$11, () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$12 = "^\\s*(```|~~~)";
      const _p$13 = "";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$12, _p$13]), "test", [v_line]);
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$12 = "^#{1,6}\\s+";
      const _p$13 = "";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$12, _p$13]), "test", [v_line]);
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$12 = "^\\s*>\\s?";
      const _p$13 = "";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$12, _p$13]), "test", [v_line]);
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$12 = "^\\s*(?:[-+*]|\\d+[.)])\\s+";
      const _p$13 = "";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$12, _p$13]), "test", [v_line]);
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$12 = "^\\s*(?:---+|___+|\\*\\*\\*+)\\s*$";
      const _p$13 = "";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$12, _p$13]), "test", [v_line]);
    }), () => {
      const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3add(v_index, 1), _M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, "length"), "<");
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$12, () => {
        const _p$13 = "|";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_line, "includes", [_p$13]);
      }), () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_is_table_divider.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_index, 1)))]));
    });
  };
  v_starts_block.val = _p$9;
  const _p$10 = (v_source, v_context) => {
    const v_fragment = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "createDocumentFragment", []);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(v_source, () => {
      const _p$11 = "";
      return _p$11;
    })]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$11 = "\\r\\n?";
    const _p$12 = "g";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$11, _p$12]);
    const _p$13 = "\n";
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "replace", [_tmp$3, _p$13]);
    const _p$14 = "\n";
    const v_lines = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "split", [_p$14]);
    const v_index = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    while (true) {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, "length"), "<");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$15)) {
        const v_element = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        const v_line = _M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val));
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_line, "trim", []);
        const _p$16 = "";
        const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$5, _p$16);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$17)) {
          v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
          v_index.val;
          continue;
        }
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$18 = "^\\s*(```|~~~)\\s*([^\\s]*)\\s*$";
        const _p$19 = "";
        const v_fence = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_p$18, _p$19]), "exec", [v_line]);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_fence)) {
          const v_content = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
          v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
          v_index.val;
          while (true) {
            const _p$20 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, "length"), "<");
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$20, () => {
              const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
              const _p$21 = `^\\s*${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_fence, _M0FP36vectie14moondesk_2dweb6bridge4text(1)))}`;
              const _p$22 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$7, [_p$21]), "test", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val))]));
              return _p$22;
            }))) {
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_content, "push", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val))]);
              v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
              v_index.val;
              continue;
            } else {
              break;
            }
          }
          const _p$20 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, "length"), "<");
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$20)) {
            v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
            v_index.val;
          }
          const _tmp$7 = v_code_block.val;
          const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_fence, _M0FP36vectie14moondesk_2dweb6bridge4text(2));
          const _p$21 = "\n";
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_fragment, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_tmp$8, _M0FP36vectie14moondesk_2dweb6bridge4call(v_content, "join", [_p$21])])]);
          continue;
        }
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$20 = "^(#{1,6})\\s+(.+)$";
        const _p$21 = "";
        const v_heading = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$7, [_p$20, _p$21]), "exec", [v_line]);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_heading)) {
          const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
          const _p$22 = `h${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_heading, _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "length"))}`;
          const v_element$2 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "createElement", [_p$22]);
          _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_element$2, "dataset"), "sourceLine", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [v_index.val]));
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_append_inline.val, [v_element$2, _M0FP36vectie14moondesk_2dweb6bridge3get(v_heading, _M0FP36vectie14moondesk_2dweb6bridge4text(2)), v_context]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_fragment, "append", [v_element$2]);
          v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
          v_index.val;
          continue;
        }
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$22 = "^\\s*(?:---+|___+|\\*\\*\\*+)\\s*$";
        const _p$23 = "";
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$8, [_p$22, _p$23]), "test", [v_line]))) {
          const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
          const _p$24 = "hr";
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_fragment, "append", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "createElement", [_p$24])]);
          v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
          v_index.val;
          continue;
        }
        const _p$24 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1), _M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, "length"), "<");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$24, () => {
          const _p$25 = "|";
          return _M0FP36vectie14moondesk_2dweb6bridge4call(v_line, "includes", [_p$25]);
        }), () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_is_table_divider.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1)))])))) {
          const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
          const _p$25 = "table";
          const v_table = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "createElement", [_p$25]);
          const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
          const _p$26 = "thead";
          const v_head = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "createElement", [_p$26]);
          const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
          const _p$27 = "tbody";
          const v_body = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "createElement", [_p$27]);
          const _tmp$12 = v_table_row.val;
          const _p$28 = "th";
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_head, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [v_line, _p$28, v_context])]);
          v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 2);
          v_index.val;
          while (true) {
            const _p$29 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, "length"), "<");
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$29, () => {
              const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val));
              const _p$30 = "|";
              return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "includes", [_p$30]);
            }), () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val)), "trim", [])))) {
              const _tmp$13 = v_table_row.val;
              const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val));
              const _p$30 = "td";
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_body, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [_tmp$14, _p$30, v_context])]);
              v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
              v_index.val;
              continue;
            } else {
              break;
            }
          }
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_table, "append", [v_head, v_body]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_fragment, "append", [v_table]);
          continue;
        }
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$25 = "^\\s*>\\s?";
        const _p$26 = "";
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$9, [_p$25, _p$26]), "test", [v_line]))) {
          const v_quoted = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
          while (true) {
            const _p$27 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, "length"), "<");
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$27, () => {
              const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
              const _p$28 = "^\\s*>\\s?";
              const _p$29 = "";
              return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$10, [_p$28, _p$29]), "test", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val))]);
            }))) {
              const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val));
              const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
              const _p$28 = "^\\s*>\\s?";
              const _p$29 = "";
              const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$11, [_p$28, _p$29]);
              const _p$30 = "";
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_quoted, "push", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "replace", [_tmp$12, _p$30])]);
              v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
              v_index.val;
              continue;
            } else {
              break;
            }
          }
          const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
          const _p$27 = "blockquote";
          const v_quote = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "createElement", [_p$27]);
          const _tmp$11 = v_render_blocks.val;
          const _p$28 = "\n";
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_quote, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_M0FP36vectie14moondesk_2dweb6bridge4call(v_quoted, "join", [_p$28]), v_context])]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_fragment, "append", [v_quote]);
          continue;
        }
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$27 = "^\\s*((?:[-+*])|(?:\\d+[.)]))\\s+(.+)$";
        const _p$28 = "";
        const v_list = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$10, [_p$27, _p$28]), "exec", [v_line]);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_list)) {
          const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$29 = "^\\d";
          const _p$30 = "";
          const v_ordered = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$11, [_p$29, _p$30]), "test", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_list, _M0FP36vectie14moondesk_2dweb6bridge4text(1))]);
          const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
          let _tmp$13;
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_ordered)) {
            const _p$31 = "ol";
            _tmp$13 = _p$31;
          } else {
            const _p$31 = "ul";
            _tmp$13 = _p$31;
          }
          const v_element$2 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "createElement", [_tmp$13]);
          while (true) {
            const _p$31 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, "length"), "<");
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$31)) {
              const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
              const _p$32 = "^\\s*((?:[-+*])|(?:\\d+[.)]))\\s+(.+)$";
              const _p$33 = "";
              const v_item = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$14, [_p$32, _p$33]), "exec", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val))]);
              const _p$34 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_item);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$34, () => {
                const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
                const _p$35 = "^\\d";
                const _p$36 = "";
                const _p$37 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$15, [_p$35, _p$36]), "test", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, _M0FP36vectie14moondesk_2dweb6bridge4text(1))]), v_ordered);
                return _p$37;
              }))) {
                break;
              }
              const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
              const _p$35 = "li";
              const v_row = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "createElement", [_p$35]);
              const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
              const _p$36 = "^\\[([ xX-])\\]\\s+";
              const _p$37 = "";
              const v_task = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$16, [_p$36, _p$37]), "exec", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, _M0FP36vectie14moondesk_2dweb6bridge4text(2))]);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_task)) {
                const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
                const _p$38 = "span";
                const v_marker = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "createElement", [_p$38]);
                const _p$39 = "mooncode-task-marker";
                _M0FP36vectie14moondesk_2dweb6bridge3put(v_marker, "className", _p$39);
                let _tmp$18;
                const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_task, _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "toLowerCase", []);
                const _p$40 = "x";
                const _p$41 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$19, _p$40);
                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$41)) {
                  const _p$42 = "[x] ";
                  _tmp$18 = _p$42;
                } else {
                  const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_task, _M0FP36vectie14moondesk_2dweb6bridge4text(1));
                  const _p$42 = "-";
                  const _p$43 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$20, _p$42);
                  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$43)) {
                    const _p$44 = "[-] ";
                    _tmp$18 = _p$44;
                  } else {
                    const _p$44 = "[ ] ";
                    _tmp$18 = _p$44;
                  }
                }
                _M0FP36vectie14moondesk_2dweb6bridge3put(v_marker, "textContent", _tmp$18);
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_row, "append", [v_marker]);
                _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_append_inline.val, [v_row, _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, _M0FP36vectie14moondesk_2dweb6bridge4text(2)), "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_task, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "length")]), v_context]);
              } else {
                _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_append_inline.val, [v_row, _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, _M0FP36vectie14moondesk_2dweb6bridge4text(2)), v_context]);
              }
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_element$2, "append", [v_row]);
              v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
              v_index.val;
              continue;
            } else {
              break;
            }
          }
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_fragment, "append", [v_element$2]);
          continue;
        }
        const v_paragraph = _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge4call(v_line, "trim", [])]);
        v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
        v_index.val;
        while (true) {
          const _p$29 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, "length"), "<");
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$29, () => {
            const _p$30 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_starts_block.val, [v_lines, v_index.val]));
            return _p$30;
          }))) {
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_paragraph, "push", [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val)), "trim", [])]);
            v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
            v_index.val;
            continue;
          } else {
            break;
          }
        }
        const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
        const _p$29 = "p";
        v_element.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "createElement", [_p$29]);
        const _tmp$12 = v_append_inline.val;
        const _tmp$13 = v_element.val;
        const _p$30 = " ";
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [_tmp$13, _M0FP36vectie14moondesk_2dweb6bridge4call(v_paragraph, "join", [_p$30]), v_context]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_fragment, "append", [v_element.val]);
        continue;
      } else {
        break;
      }
    }
    return v_fragment;
  };
  v_render_blocks.val = _p$10;
  const _p$11 = (v_headings) => {
    const v_used = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Set"), []);
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_headings);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_13191 = _bind$3[_];
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(item_13191, "textContent"), "trim", []), "toLowerCase", []);
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$12 = "\\s+";
        const _p$13 = "g";
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$12, _p$13]);
        const _p$14 = "-";
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "replace", [_tmp$4, _p$14]);
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$15 = "[^\\p{L}\\p{N}_-]";
        const _p$16 = "gu";
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_p$15, _p$16]);
        const _p$17 = "";
        const v_stem = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "replace", [_tmp$7, _p$17]), () => {
          const _p$18 = "section";
          return _p$18;
        });
        let v_id = v_stem;
        let v_suffix = 1;
        while (true) {
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_used, "has", [v_id]))) {
            const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge4text(v_stem);
            v_suffix = _M0FP36vectie14moondesk_2dweb6bridge3add(v_suffix, 1);
            const _p$18 = `${_tmp$8}-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_suffix)}`;
            v_id = _p$18;
            v_id;
            continue;
          } else {
            break;
          }
        }
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_used, "add", [v_id]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(item_13191, "id", v_id);
        const _p$18 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
        _M0FP36vectie14moondesk_2dweb6bridge3put(item_13191, "tabIndex", _p$18);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_heading_i_ds.val = _p$11;
  const _p$12 = (v_text, v_line) => {
    let v_offset = 0;
    let v_index = 0;
    while (true) {
      const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index, v_line, "<");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$13)) {
        const _p$14 = "\n";
        const v_next = _M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "indexOf", [_p$14, v_offset]);
        const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_next, 0, "<");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$15)) {
          return _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, "length");
        }
        v_offset = _M0FP36vectie14moondesk_2dweb6bridge3add(v_next, 1);
        v_offset;
        v_index = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index, 1);
        v_index;
        continue;
      } else {
        break;
      }
    }
    return v_offset;
  };
  v_markdown_line_offset.val = _p$12;
  const _p$13 = (v_editor, v_line) => {
    const v_start = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_markdown_line_offset.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "value"), v_line]);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "value");
    const _p$14 = "\n";
    const v_end = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "indexOf", [_p$14, v_start]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_editor, "focus", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
    let _tmp$2;
    const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_end, 0, "<");
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$15)) {
      _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "value"), "length");
    } else {
      _tmp$2 = v_end;
    }
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_editor, "setSelectionRange", [v_start, _tmp$2]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$16 = "div";
    const v_mirror = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "createElement", [_p$16]);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$17 = "span";
    const v_marker = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "createElement", [_p$17]);
    const v_computed = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "ownerDocument"), "defaultView"), "getComputedStyle", [v_editor]);
    const _p$18 = "font";
    const _p$19 = "lineHeight";
    const _p$20 = "letterSpacing";
    const _p$21 = "padding";
    const _p$22 = "boxSizing";
    const _p$23 = "tabSize";
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$18, _p$19, _p$20, _p$21, _p$22, _p$23]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$2) {
        const item_14312 = _bind$3[_];
        _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_mirror, "style"), _M0FP36vectie14moondesk_2dweb6bridge4text(item_14312), _M0FP36vectie14moondesk_2dweb6bridge3get(v_computed, _M0FP36vectie14moondesk_2dweb6bridge4text(item_14312)));
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_mirror, "style");
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_mirror, "style"), "cssText");
    const _p$24 = `;position:fixed;visibility:hidden;pointer-events:none;white-space:pre-wrap;overflow-wrap:break-word;width:${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "clientWidth"))}px;`;
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$6, "cssText", _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$7, _p$24));
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_mirror, "append", [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "createTextNode", [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "value"), "slice", [0, v_start])]), v_marker]);
    const _p$25 = "​";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_marker, "textContent", _p$25);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "body"), "append", [v_mirror]);
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
    const _p$26 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_marker, "offsetTop")) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_mirror, "offsetTop"));
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6number(_p$26);
    const _p$27 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "clientHeight")) / _M0FP36vectie14moondesk_2dweb6bridge6number(3);
    const _p$28 = _tmp$9 - _M0FP36vectie14moondesk_2dweb6bridge6number(_p$27);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_editor, "scrollTop", _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "max", [0, _p$28]));
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_mirror, "remove", []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_reveal_editor_heading.val = _p$13;
  const _p$14 = (v_source, v_state, v_heading) => {
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "select"), "value", _M0FP36vectie14moondesk_2dweb6bridge3get(v_heading, "id"));
    const _p$15 = ".markdown-edit-surface";
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(v_source, "closest", [_p$15]);
    const _p$16 = "textarea.markdown-editor";
    const v_editor = _M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp, "querySelector", [_p$16]);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_editor)) {
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reveal_editor_heading.val, [v_editor, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_heading, "dataset"), "sourceLine")])]);
    }
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "ownerDocument"), "defaultView");
    const _p$17 = "(prefers-reduced-motion: reduce)";
    const v_reduced = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$2, "matchMedia", [_p$17]), "matches");
    const v_distance = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "abs", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_heading, "getBoundingClientRect", []), "top")]);
    const v_viewport = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "ownerDocument"), "defaultView"), "innerHeight"), () => 800);
    const _p$18 = "start";
    const _tmp$3 = { _0: "block", _1: _p$18 };
    let _tmp$4;
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(v_reduced, () => {
      const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_viewport) * _M0FP36vectie14moondesk_2dweb6bridge6number(2);
      const _p$20 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_distance, _p$19, ">");
      return _p$20;
    }))) {
      const _p$19 = "auto";
      _tmp$4 = _p$19;
    } else {
      const _p$19 = "smooth";
      _tmp$4 = _p$19;
    }
    _M0FP36vectie14moondesk_2dweb6bridge10method__if(v_heading, "scrollIntoView", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, { _0: "behavior", _1: _tmp$4 }], 2))]);
    const _p$19 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_editor);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$19)) {
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_heading, "focus", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_navigate_heading.val = _p$14;
  const _p$15 = (v_source, v_root) => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
    const _p$16 = "h1,h2,h3,h4,h5,h6";
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelectorAll", [_p$16])])]));
    const _p$17 = (v_heading) => {
      const _p$18 = "blockquote";
      const _p$19 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_heading, "closest", [_p$18]));
      return _p$19;
    };
    const v_headings = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "filter", [_p$17]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_heading_i_ds.val, [v_headings]);
    const v_previous = _M0FP36vectie14moondesk_2dweb6bridge4call(v_outlines.val, "get", [v_source]);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_previous, "onClick"))) {
      const _p$18 = "click";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "removeEventListener", [_p$18, _M0FP36vectie14moondesk_2dweb6bridge3get(v_previous, "onClick")]);
    }
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_outlines.val, "delete", [v_source]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "classList");
    const _p$18 = "book-markdown-source";
    const _p$19 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "contains", [_p$18]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$19, () => {
      const _p$20 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_headings, "length"), 2, "<");
      return _p$20;
    }))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$20 = "nav";
    const v_nav = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "createElement", [_p$20]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$21 = "label";
    const v_label = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "createElement", [_p$21]);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$22 = "select";
    const v_select = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "createElement", [_p$22]);
    const _p$23 = "document-sections";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_nav, "className", _p$23);
    const _p$24 = "aria-label";
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "uiText");
    const _p$25 = "Document sections";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_nav, "setAttribute", [_p$24, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$25])]);
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "uiText");
    const _p$26 = "Sections";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_label, "textContent", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_p$26]));
    const _p$27 = "aria-label";
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "uiText");
    const _p$28 = "Jump to section";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_select, "setAttribute", [_p$27, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$28])]);
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_headings);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$10 = 0;
    while (true) {
      const _ = _tmp$10;
      if (_ < _bind$2) {
        const item_16530 = _bind$3[_];
        const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
        const _p$29 = "option";
        const v_option = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "createElement", [_p$29]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_option, "value", _M0FP36vectie14moondesk_2dweb6bridge3get(item_16530, "id"));
        const _p$30 = " ";
        const _p$31 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_16530, "tagName"), _M0FP36vectie14moondesk_2dweb6bridge4text(1))])) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_option, "textContent", _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge4call(_p$30, "repeat", [_p$31]), _M0FP36vectie14moondesk_2dweb6bridge3get(item_16530, "textContent")));
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_select, "append", [v_option]);
        _tmp$10 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_label, "append", [v_select]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_nav, "append", [v_label]);
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_label, "style");
    const _p$29 = "display:flex;align-items:center;gap:8px;width:100%;min-width:0";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$11, "cssText", _p$29);
    const v_state = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "headings", _1: v_headings }, { _0: "nav", _1: v_nav }, { _0: "select", _1: v_select }], 3));
    const _p$30 = (v_heading) => {
      const _p$31 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_heading, "id"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_previous, "select"), "value"));
      return _p$31;
    };
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_headings, "some", [_p$30]))) {
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_select, "value", _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_previous, "select"), "value"));
    }
    const _p$31 = "change";
    const _p$32 = () => {
      const _p$33 = (v_item) => {
        const _p$34 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "id"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_select, "value"));
        return _p$34;
      };
      const v_heading = _M0FP36vectie14moondesk_2dweb6bridge4call(v_headings, "find", [_p$33]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_heading)) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_navigate_heading.val, [v_source, v_state, v_heading]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_select, "addEventListener", [_p$31, _p$32]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "prepend", [v_nav]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_outlines.val, "set", [v_source, v_state]);
    const _p$33 = (v_event) => {
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
      const _p$34 = "a[href^=\"#\"]";
      const v_anchor = _M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$12, "closest", [_p$34]);
      const _p$35 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_anchor);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$35)) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const v_id = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6global("decodeURIComponent");
        const _p$36 = "href";
        v_id.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(v_anchor, "getAttribute", [_p$36]), "slice", [1])]);
        v_id.val;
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
      } else {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _p$36 = (v_item) => {
        const _p$37 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "id"), v_id.val);
        return _p$37;
      };
      const v_heading = _M0FP36vectie14moondesk_2dweb6bridge4call(v_headings, "find", [_p$36]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_heading)) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_navigate_heading.val, [v_source, v_state, v_heading]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "onClick", _p$33);
    const _p$34 = "click";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "addEventListener", [_p$34, _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "onClick")]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_install_document_outline.val = _p$15;
  const _p$16 = (v_source) => {
    const v_state = _M0FP36vectie14moondesk_2dweb6bridge4call(v_outlines.val, "get", [v_source]);
    const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_state);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$17, () => {
      const _p$18 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_source, "getClientRects", []), "length"));
      return _p$18;
    }))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const v_top = _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "nav"), "getBoundingClientRect", []), "bottom"), 12);
    let v_low = 0;
    let v_high = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "headings"), "length");
    while (true) {
      const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_low, v_high, "<");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$18)) {
        const v_middle = _M0FP36vectie14moondesk_2dweb6bridge15unsigned__shift(_M0FP36vectie14moondesk_2dweb6bridge3add(v_low, v_high), 1);
        const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "headings"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_middle)), "getBoundingClientRect", []), "top"), v_top, "<=");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$19)) {
          v_low = _M0FP36vectie14moondesk_2dweb6bridge3add(v_middle, 1);
          v_low;
        } else {
          v_high = v_middle;
          v_high;
        }
        continue;
      } else {
        break;
      }
    }
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "select");
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "headings");
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
    const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_low) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "value", _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$2, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "max", [0, _p$18]))), "id"));
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_sync_active_section.val = _p$16;
  const _p$17 = (v_root, v_content) => {
    const v_walker = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "createTreeWalker", [v_root, 4]);
    const v_candidates = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    while (true) {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_walker, "nextNode", []), () => {
        const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_candidates, "length"), 128, "<");
        return _p$18;
      }))) {
        const v_node = _M0FP36vectie14moondesk_2dweb6bridge3get(v_walker, "currentNode");
        const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "parentElement");
        const _p$18 = "p,li,td";
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp, "closest", [_p$18]), () => {
          const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "parentElement");
          const _p$19 = "code,pre,a,button";
          const _p$20 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "closest", [_p$19]));
          return _p$20;
        }), () => {
          const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$19 = "\\d";
          const _p$20 = "";
          return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$19, _p$20]), "test", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "data")]);
        }))) {
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_candidates, "push", [v_node]);
        }
        continue;
      } else {
        break;
      }
    }
    let v_cursor = 0;
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_candidates);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_18712 = _bind$3[_];
        const v_text = _M0FP36vectie14moondesk_2dweb6bridge3get(item_18712, "data");
        const v_start = _M0FP36vectie14moondesk_2dweb6bridge4call(v_content, "indexOf", [v_text, v_cursor]);
        const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_start, 0, ">=");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$18)) {
          v_cursor = _M0FP36vectie14moondesk_2dweb6bridge3add(v_start, _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, "length"));
          v_cursor;
        }
        const v_parts = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "createDocumentFragment", []);
        let v_last = 0;
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$19 = "(?<![A-Za-z0-9._-])(?:\\d+\\.\\d+|\\d+(?:,\\d{3})+)(?![A-Za-z0-9.])";
        const _p$20 = "g";
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "matchAll", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$19, _p$20])]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$3 = 0;
        while (true) {
          const _$2 = _tmp$3;
          if (_$2 < _bind$5) {
            const item_18941 = _bind$6[_$2];
            const v_value = _M0FP36vectie14moondesk_2dweb6bridge3get(item_18941, _M0FP36vectie14moondesk_2dweb6bridge4text(0));
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_parts, "append", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "slice", [v_last, _M0FP36vectie14moondesk_2dweb6bridge3get(item_18941, "index")])]);
            const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
            const _p$21 = "button";
            const v_button = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "createElement", [_p$21]);
            const _p$22 = "button";
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "type", _p$22);
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "textContent", v_value);
            const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "uiText");
            const _p$23 = "Check source";
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "title", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_p$23]));
            const _p$24 = "work-number";
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "className", _p$24);
            const _p$25 = "click";
            const _p$26 = () => {
              const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("CustomEvent");
              const _p$27 = "moondesk:check-number";
              const _tmp$7 = { _0: "bubbles", _1: true };
              const _tmp$8 = { _0: "composed", _1: true };
              const _tmp$9 = { _0: "number", _1: v_value };
              const _tmp$10 = { _0: "context", _1: v_text };
              const _tmp$11 = { _0: "offset", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(item_18941, "index") };
              let _tmp$12;
              const _p$28 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_start, 0, "<");
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$28)) {
                const _p$29 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
                _tmp$12 = _p$29;
              } else {
                _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3add(v_start, _M0FP36vectie14moondesk_2dweb6bridge3get(item_18941, "index"));
              }
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_button, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_p$27, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$8, { _0: "detail", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$9, _tmp$10, _tmp$11, { _0: "at", _1: _tmp$12 }], 4)) }], 3))])]);
              return _M0FP36vectie14moondesk_2dweb6bridge7missing;
            };
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_button, "addEventListener", [_p$25, _p$26]);
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_parts, "append", [v_button]);
            v_last = _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(item_18941, "index"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_value, "length"));
            v_last;
            _tmp$3 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_parts, "append", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "slice", [v_last])]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(item_18712, "replaceWith", [v_parts]);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_link_report_numbers.val = _p$17;
  const _p$18 = (v_source, v_root, v_context) => {
    const _p$19 = ".work-document-preview";
    const v_view = _M0FP36vectie14moondesk_2dweb6bridge4call(v_source, "closest", [_p$19]);
    const _p$20 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_view);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$20, () => {
      const _p$21 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "workspace"));
      return _p$21;
    }), () => {
      const _p$21 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "path"));
      return _p$21;
    }))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const v_win = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "ownerDocument"), "defaultView");
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "ownerDocument");
    const _p$21 = "[data-testid=\"workspace-feature-overlays\"]";
    const v_overlay = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$21]);
    const v_library = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
      v_library.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_overlay, "dataset"), "state"), () => {
        const _p$22 = "{}";
        return _p$22;
      })]), "library_scope");
      v_library.val;
      return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
    });
    if (_bind.$tag === 1) {
      const _Ok = _bind;
      const _x = _Ok._0;
      if (_x.$tag === 1) {
        const _Some = _x;
        const _result = _Some._0;
        return _result;
      }
    }
    const _p$22 = "moondesk.reading:";
    const v_key = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$22, _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge4list([v_library.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "workspace"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "path")])]));
    const v_previous = _M0FP36vectie14moondesk_2dweb6bridge4call(v_readers.val, "get", [v_view]);
    const _p$23 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_previous, "key"), v_key);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$23, () => {
      const _p$24 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_previous, "source"), v_source);
      return _p$24;
    }))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    _M0FP36vectie14moondesk_2dweb6bridge10method__if(v_previous, "detach", []);
    const v_saved = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _bind$2 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
      v_saved.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_win, "localStorage"), "getItem", [v_key])]);
      v_saved.val;
      return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
    });
    if (_bind$2.$tag === 1) {
      const _Ok = _bind$2;
      const _x = _Ok._0;
      if (_x.$tag === 1) {
        const _Some = _x;
        const _result = _Some._0;
        return _result;
      }
    }
    const v_frame = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge3get(v_win, "requestAnimationFrame"), "bind", [v_win]), () => {
      const _p$24 = (v_callback) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_win, "setTimeout", [v_callback, 0]);
      return _p$24;
    });
    const _p$24 = (v_node) => {
      const _p$25 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_node, "getBoundingClientRect", []), "top")) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_view, "getBoundingClientRect", []), "top"));
      return _p$25;
    };
    const v_offset = _p$24;
    const v_scheduled = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
    const _p$25 = () => {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_scheduled.val)) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      v_scheduled.val = true;
      v_scheduled.val;
      const _p$26 = () => {
        v_scheduled.val = false;
        v_scheduled.val;
        const _p$27 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_view, "isConnected"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$27, () => {
          const _p$28 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_readers.val, "get", [v_view]), "key"), v_key);
          return _p$28;
        }), () => {
          const _p$28 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_view, "clientHeight"));
          return _p$28;
        }))) {
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        }
        const v_heading = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "getElementById", [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_outlines.val, "get", [v_source]), "select"), "value"), () => {
          const _p$28 = "";
          return _p$28;
        })]);
        const v_position = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "top", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_view, "scrollTop") }], 1));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_heading, () => {
          const _p$28 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_position, "top"), 0, ">");
          return _p$28;
        }))) {
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_position, "section", _M0FP36vectie14moondesk_2dweb6bridge3get(v_heading, "id"));
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_position, "offset", _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_offset, [v_heading]));
        }
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_win, "localStorage"), "setItem", [v_key, _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_position])]);
          return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
        });
        if (_bind$3.$tag === 1) {
          const _Ok = _bind$3;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            return _result;
          }
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_frame, [_p$26]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_persist = _p$25;
    const _tmp$2 = v_readers.val;
    const _tmp$3 = { _0: "key", _1: v_key };
    const _tmp$4 = { _0: "source", _1: v_source };
    const _p$26 = () => {
      const _p$27 = "scroll";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(v_view, "removeEventListener", [_p$27, v_persist]);
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "set", [v_view, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, { _0: "detach", _1: _p$26 }], 3))]);
    const _p$27 = "scroll";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_view, "addEventListener", [_p$27, v_persist, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "passive", _1: true }], 1))]);
    const _p$28 = () => {
      const _p$29 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "isConnected"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$29, () => {
        const _p$30 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_readers.val, "get", [v_view]), "key"), v_key);
        return _p$30;
      }))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const v_heading = _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(v_saved.val, "section"), () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "getElementById", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_saved.val, "section")]));
      let _tmp$5;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_heading, () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), "isFinite", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_saved.val, "offset")])))) {
        const _p$30 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_view, "scrollTop"), _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_offset, [v_heading]))) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_saved.val, "offset"));
        _tmp$5 = _p$30;
      } else {
        _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_saved.val, "top")]), () => 0);
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_view, "scrollTop", _tmp$5);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sync_active_section.val, [v_source]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_frame, [_p$28]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_resume_reading.val = _p$18;
  const _p$19 = (v_source, arg_1) => {
    const v_immediate = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => false);
    const _p$20 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [v_source]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$20)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _p$21 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_immediate);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$21, () => {
      const _p$22 = ".markdown-live-preview";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(v_source, "closest", [_p$22]);
    }))) {
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("clearTimeout"), [_M0FP36vectie14moondesk_2dweb6bridge4call(v_preview_timers.val, "get", [v_source])]);
      const _tmp = v_preview_timers.val;
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("setTimeout");
      const _p$22 = () => {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_preview_timers.val, "delete", [v_source]);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "isConnected"))) {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_render_source.val, [v_source, true]);
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "set", [v_source, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$22, 150])]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const v_content = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "textContent"), () => {
      const _p$22 = "";
      return _p$22;
    });
    const v_context = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workspace", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "dataset"), "bookWorkspace") }, { _0: "path", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "dataset"), "bookPath") }], 2));
    const v_identity = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge4list([v_content, v_context])]);
    const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(v_rendered_sources.val, "get", [v_source]), v_identity);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$22)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const v_root = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "shadowRoot"), () => {
      const _p$23 = "open";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(v_source, "attachShadow", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "mode", _1: _p$23 }], 1))]);
    });
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$23 = "style";
    const v_style = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "createElement", [_p$23]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_style, "textContent", v_markdown_style.val);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "replaceChildren", [v_style, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_render_blocks.val, [v_content, v_context])]);
    const _p$24 = ".work-document-preview";
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_source, "closest", [_p$24]), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$25 = "^(wiki|inbox)\\/.*\\.(md|markdown)$";
      const _p$26 = "i";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$25, _p$26]), "test", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "path")]);
    }), () => {
      const _p$25 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_content, "length"), 524288, "<=");
      return _p$25;
    }))) {
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_link_report_numbers.val, [v_root, v_content]);
    }
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_install_document_outline.val, [v_source, v_root]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_resume_reading.val, [v_source, v_root, v_context]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_rendered_sources.val, "set", [v_source, v_identity]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_render_source.val = _p$19;
  const _p$20 = (arg_0) => {
    const v_root = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => _M0FP36vectie14moondesk_2dweb6bridge6global("document"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("Element"), "prototype"), "isPrototypeOf", [v_root]), () => {
      const _p$21 = "[data-testid=\"mooncode-markdown-source\"]";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "matches", [_p$21]);
    }))) {
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_render_source.val, [v_root]);
    }
    const _p$21 = "[data-testid=\"mooncode-markdown-source\"]";
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge10method__if(v_root, "querySelectorAll", [_p$21]), () => _M0FP36vectie14moondesk_2dweb6bridge4list([])));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_23327 = _bind$3[_];
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_render_source.val, [item_23327]);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_render_pending.val = _p$20;
  const _p$21 = () => {
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_installed.val)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    v_installed.val = true;
    v_installed.val;
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_render_pending.val, []);
    const v_scroll_frame = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$22 = "scroll";
    const _p$23 = (v_event) => {
      if (_M0FP36vectie14moondesk_2dweb20workspace__observers14in__transcript(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target"))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
      const _p$24 = "textarea";
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$2, "matches", [_p$24]), () => v_scroll_frame.val))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      v_scroll_frame.val = true;
      v_scroll_frame.val;
      const v_schedule = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "requestAnimationFrame"), () => {
        const _p$25 = (v_callback) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("setTimeout"), [v_callback, 16]);
        return _p$25;
      });
      const _p$25 = () => {
        v_scroll_frame.val = false;
        v_scroll_frame.val;
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
        const _p$26 = ".book-markdown-source";
        const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "querySelectorAll", [_p$26]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$4 = 0;
        while (true) {
          const _ = _tmp$4;
          if (_ < _bind$2) {
            const item_23873 = _bind$3[_];
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sync_active_section.val, [item_23873]);
            _tmp$4 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_schedule, [_p$25]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "addEventListener", [_p$22, _p$23, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "capture", _1: true }, { _0: "passive", _1: true }], 2))]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("MutationObserver");
    const _p$24 = (v_records) => {
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_records);
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind$2) {
          const item_24058 = _bind$3[_];
          const v_target = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
          v_target.val = _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("Element"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_24058, "target")])) ? _M0FP36vectie14moondesk_2dweb6bridge3get(item_24058, "target") : _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_24058, "target"), "parentElement");
          const _tmp$4 = v_target.val;
          const _p$25 = "[data-testid=\"mooncode-markdown-source\"]";
          const v_source = _M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$4, "closest", [_p$25]);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_source)) {
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_render_source.val, [v_source]);
          }
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge3get(item_24058, "addedNodes"));
          const _bind$5 = _bind$4.len;
          const _bind$6 = _bind$4.buf;
          let _tmp$5 = 0;
          while (true) {
            const _$2 = _tmp$5;
            if (_$2 < _bind$5) {
              const item_24318 = _bind$6[_$2];
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("Element"), "prototype"), "isPrototypeOf", [item_24318]))) {
                _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_render_pending.val, [item_24318]);
              }
              _tmp$5 = _$2 + 1 | 0;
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
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$24]);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$25 = "app";
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "getElementById", [_p$25]), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "body"));
    const _tmp$6 = { _0: "childList", _1: true };
    const _tmp$7 = { _0: "characterData", _1: true };
    const _tmp$8 = { _0: "attributes", _1: true };
    const _p$26 = "data-book-workspace";
    const _p$27 = "data-book-path";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "observe", [_tmp$5, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, _tmp$7, _tmp$8, { _0: "attributeFilter", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$26, _p$27]) }, { _0: "subtree", _1: true }], 5))]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_install_moon_code_markdown_runtime.val = _p$21;
  v_installed.val = false;
  v_rendered_sources.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("WeakMap"), []);
  v_preview_timers.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("WeakMap"), []);
  v_outlines.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("WeakMap"), []);
  const _p$22 = "\n:host { display: block; white-space: normal; word-break: break-word; }\n:host > :first-child { margin-top: 0; }\n:host > :last-child { margin-bottom: 0; }\np, ul, ol, blockquote, table { margin: 0 0 12px; }\nh1, h2, h3, h4, h5, h6 { margin: 16px 0 8px; line-height: 1.3; }\nh1, h2, h3, h4, h5, h6 { scroll-margin-block-start: 64px; }\n.document-sections { position: sticky; top: 0; z-index: 1; display: flex; align-items: center; gap: 8px; padding: 8px 0; margin-bottom: 12px; background: var(--bg-raised, #fff); color: var(--ink, #1f2937); font: var(--text-control, 13px)/1.4 var(--font-ui, system-ui); }\n.document-sections select { min-width: 0; flex: 1; max-width: 100%; height: var(--control-height, 32px); border: 1px solid var(--line, #a7b1c2); border-radius: var(--radius-control, 6px); background: inherit; color: inherit; font: inherit; padding-inline: 8px; }\n.document-sections select:focus-visible { outline: 2px solid var(--accent, #2563eb); outline-offset: 2px; }\n@media (prefers-reduced-motion: reduce) { :host { scroll-behavior: auto; } }\nh1 { font-size: 1.4em; } h2 { font-size: 1.25em; }\nul, ol { padding-left: 24px; } li + li { margin-top: 4px; }\nblockquote { padding-left: 12px; border-left: 3px solid #a7b1c2; }\na { color: #2563eb; overflow-wrap: anywhere; }\na:focus-visible, button:focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }\nimg { max-width: 100%; height: auto; }\n.work-number { color: inherit; cursor: pointer; font: inherit; padding: 0; border: 0; background: transparent; text-decoration: underline dotted var(--accent, #5777ad); text-underline-offset: 3px; }\n.work-number:hover { color: var(--accent, #2563eb); }\n.mooncode-inline-code { font-family: ui-monospace, SFMono-Regular, monospace; font-size: .9em; }\n.mooncode-code-block { max-width: 100%; overflow: auto; border-radius: 8px; background: #101827; color: #f8fafc; }\n.mooncode-code-toolbar { display: flex; justify-content: space-between; padding: 6px 10px; }\n.mooncode-copy-button { border: 0; border-radius: 4px; cursor: pointer; }\n.mooncode-code-block pre { overflow: auto; margin: 0; padding: 10px; white-space: pre; }\ntable { border-collapse: collapse; display: block; overflow-x: auto; }\nth, td { border: 1px solid #a7b1c2; padding: 4px 8px; }\n";
  v_markdown_style.val = _p$22;
  v_readers.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("WeakMap"), []);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bookReference", _1: v_book_reference.val }, { _0: "markdownLineOffset", _1: v_markdown_line_offset.val }, { _0: "resumeReading", _1: v_resume_reading.val }, { _0: "installMoonCodeMarkdownRuntime", _1: v_install_moon_code_markdown_runtime.val }], 4));
}

const deskModule = _M0FP36vectie14moondesk_2dweb31mooncode__markdown__runtime__js10initialize({"uiText": deskImport0["uiText"]});
export const bookReference = deskModule["bookReference"];
export const markdownLineOffset = deskModule["markdownLineOffset"];
export const resumeReading = deskModule["resumeReading"];
export const installMoonCodeMarkdownRuntime = deskModule["installMoonCodeMarkdownRuntime"];
