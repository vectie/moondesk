// Generated from ui/desk-web/workspace_motion_runtime_js/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "./workspace-frame.js"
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
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol = (n) => Object.is(typeof n, "symbol");
function _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok.prototype.$tag = 1;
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
function _M0MPC16double6Double3max(self, other) {
  return self !== self ? other : other !== other ? self : self > other ? self : other;
}
function _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x) {
  return new _M0TPC13ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value4castGORP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
  return self;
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
function _M0FP36vectie14moondesk_2dweb6bridge4kind(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(item) ? "string" : _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(item) ? "boolean" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(item) ? "number" : _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) ? "undefined" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol(item) ? "symbol" : _M0FP36vectie14moondesk_2dweb6bridge7present(_M0FP36vectie14moondesk_2dweb6bridge3get(item, "call")) ? "function" : "object";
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
function _M0FP36vectie14moondesk_2dweb6bridge6remove(target, key) {
  return _M0FP36vectie14moondesk_2dweb6bridge7present(target) ? _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Reflect"), "deleteProperty", [target, key]) : true;
}
function _M0FP36vectie14moondesk_2dweb30workspace__motion__runtime__js23mutations__inside__tail(tail, records) {
  const size = _M0FP36vectie14moondesk_2dweb6bridge3get(records, "length");
  if (!_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(size)) {
    return false;
  }
  const count = size;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < count) {
      const target = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(records, i), "target");
      if (!_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge10method__if(tail, "contains", [target]))) {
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
function _M0FP36vectie14moondesk_2dweb30workspace__motion__runtime__js10initializeN18pin__after__layoutS134(_env, list) {
  const pending_pin = _env._3;
  const v_prepend_anchor = _env._2;
  const v_pinned_to_bottom = _env._1;
  const v_scroll_list_to_bottom = _env._0;
  if (pending_pin.val === list) {
    pending_pin.val = _M0FP36vectie14moondesk_2dweb6bridge7missing;
  }
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_pinned_to_bottom.val) && (!_M0FP36vectie14moondesk_2dweb6bridge5truth(v_prepend_anchor.val) && _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(list, "isConnected")))) {
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_scroll_list_to_bottom.val, [list]);
    return;
  } else {
    return;
  }
}
function _M0FP36vectie14moondesk_2dweb30workspace__motion__runtime__js10initializeN12resume__tailS135(_env) {
  const v_prepend_anchor = _env._4;
  const v_pinned_to_bottom = _env._3;
  const v_last_user_scroll_gesture_at = _env._2;
  const pin_bottom = _env._1;
  const v_user_scrolled_up = _env._0;
  v_pinned_to_bottom.val = true;
  v_user_scrolled_up.val = false;
  v_prepend_anchor.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
  v_last_user_scroll_gesture_at.val = 0;
  const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
  const _p$2 = ".code-workbench .mooncode-transcript-list";
  const list = _M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp, "querySelector", [_p$2]);
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(list)) {
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(pin_bottom, [list]);
    return;
  } else {
    return;
  }
}
function _M0FP36vectie14moondesk_2dweb30workspace__motion__runtime__js10initialize(bindings) {
  const request_frame = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "requestWorkspaceFrame");
  const last_viewport_height = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_scheduled = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_last_surface_key = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_pinned_to_bottom = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_active_session_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_last_transcript_scroll_height = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_last_transcript_count = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_prepend_anchor = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_user_scrolled_up = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_load_earlier_cooldown_until = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_last_observed_tail = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_tail_resize_observer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_previous_scroll_top = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_last_user_scroll_gesture_at = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_seen_transcript_keys = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_observed_transcript_lists = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_transcript_item_key = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_animate_new_transcript_items = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_scroll_list_to_bottom = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const pending_pin = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_observe_tail_element = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_trigger_progressive_load_earlier = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_sync_transcript_scroll = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_bind_smooth_disclosures = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_bind_composer_send = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_is_embedded_in_host = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_prefers_reduced_motion = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_sync_mode_indicator = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_pulse_destination_entrance = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_wiki_pinned_to_bottom = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_wiki_previous_scroll_top = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_wiki_last_scroll_height = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_wiki_last_user_gesture_at = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_sync_wiki_chat_scroll = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_enhance = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_schedule = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_install_workspace_motion = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = (v_el, v_index) => {
    const v_item_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_role = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    v_item_id.val = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_el, "dataset"), "itemId"), () => {
      const _p$3 = "";
      return _p$3;
    });
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_item_id.val)) {
      return v_item_id.val;
    }
    v_role.val = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_el, "dataset"), "role"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_el, "dataset"), "testid")), () => {
      const _p$3 = "row";
      return _p$3;
    });
    const v_turn = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_el, "dataset"), "clientTurnId"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_el, "dataset"), "commandId")), () => {
      const _p$3 = "";
      return _p$3;
    });
    const _p$3 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_role.val)}:${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(v_turn, () => v_index))}`;
    return _p$3;
  };
  v_transcript_item_key.val = _p$2;
  const _p$3 = (v_list, v_session_id, arg_2) => {
    const v_skip_animation = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_2, () => false);
    const v_children = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prefers_reduced_motion.val, []))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const v_key = _M0FP36vectie14moondesk_2dweb6bridge11alternative(v_session_id, () => {
      const _p$4 = "__default__";
      return _p$4;
    });
    let v_seen = _M0FP36vectie14moondesk_2dweb6bridge4call(v_seen_transcript_keys.val, "get", [v_key]);
    const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_seen);
    const v_initial_load = _p$4;
    const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_seen);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
      v_seen = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Set"), []);
      v_seen;
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_seen_transcript_keys.val, "set", [v_key, v_seen]);
    }
    v_children.val = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_list, "children"), () => _M0FP36vectie14moondesk_2dweb6bridge4list([]));
    const v_i = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    while (true) {
      const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_i.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_children.val, "length"), "<");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$6)) {
        const v_el = _M0FP36vectie14moondesk_2dweb6bridge3get(v_children.val, _M0FP36vectie14moondesk_2dweb6bridge4text(v_i.val));
        const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_el, "dataset"), "testid");
        const _p$7 = "mooncode-load-earlier";
        const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp, _p$7);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
          v_i.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_i.val, 1);
          v_i.val;
          continue;
        }
        const v_id = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_transcript_item_key.val, [v_el, v_i.val]);
        const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_seen, "has", [v_id]));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$9)) {
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_seen, "add", [v_id]);
          const _p$10 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_initial_load);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$10, () => {
            const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_skip_animation);
            return _p$11;
          }), () => {
            const _tmp$2 = v_i.val;
            const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_children.val, "length")) - _M0FP36vectie14moondesk_2dweb6bridge6number(2);
            const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_tmp$2, _p$11, ">=");
            return _p$12;
          }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_el, "dataset")))) {
            const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_el, "dataset");
            const _p$11 = "true";
            _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "mdNew", _p$11);
            const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("setTimeout");
            const _p$12 = () => {
              const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_el, "dataset"), "mdNew");
              const _p$13 = "true";
              const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$13);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$14)) {
                _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge3get(v_el, "dataset"), "mdNew");
              }
              return _M0FP36vectie14moondesk_2dweb6bridge7missing;
            };
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$12, 240]);
          }
        }
        v_i.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_i.val, 1);
        v_i.val;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_animate_new_transcript_items.val = _p$3;
  const _p$4 = (list) => {
    const height = _M0FP36vectie14moondesk_2dweb6bridge3get(list, "scrollHeight");
    last_viewport_height.val = _M0FP36vectie14moondesk_2dweb6bridge3get(list, "clientHeight");
    const bottom = _M0MPC16double6Double3max(_M0FP36vectie14moondesk_2dweb6bridge6number(height) - _M0FP36vectie14moondesk_2dweb6bridge6number(last_viewport_height.val), 0);
    const top = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(list, "scrollTop"));
    if (Math.abs(top - bottom) >= 1) {
      _M0FP36vectie14moondesk_2dweb6bridge3put(list, "scrollTop", bottom);
    }
    v_previous_scroll_top.val = bottom;
    v_last_transcript_scroll_height.val = height;
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_scroll_list_to_bottom.val = _p$4;
  const _env = { _0: v_scroll_list_to_bottom, _1: v_pinned_to_bottom, _2: v_prepend_anchor, _3: pending_pin };
  const _p$5 = (list) => {
    if (pending_pin.val === list) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    pending_pin.val = list;
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$6 = () => {
      if (pending_pin.val === list) {
        _M0FP36vectie14moondesk_2dweb30workspace__motion__runtime__js10initializeN18pin__after__layoutS134(_env, list);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(request_frame, [_tmp, _p$6]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const pin_bottom = _p$5;
  const _p$6 = (v_list) => {
    const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge4kind(_M0FP36vectie14moondesk_2dweb6bridge6global("ResizeObserver"));
    const _p$8 = "undefined";
    const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_p$7, _p$8);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$9)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const v_tail = _M0FP36vectie14moondesk_2dweb6bridge3get(v_list, "lastElementChild");
    const _p$10 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_tail);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$10, () => {
      const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_tail, v_last_observed_tail.val);
      return _p$11;
    }))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_tail_resize_observer.val)) {
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_tail_resize_observer.val, "disconnect", []);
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
    }
    v_last_observed_tail.val = v_tail;
    v_last_observed_tail.val;
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("ResizeObserver");
    const _p$11 = () => {
      _M0FP36vectie14moondesk_2dweb30workspace__motion__runtime__js10initializeN18pin__after__layoutS134(_env, v_list);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    v_tail_resize_observer.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$11]);
    v_tail_resize_observer.val;
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_tail_resize_observer.val, "observe", [v_tail]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_observe_tail_element.val = _p$6;
  const _p$7 = (v_list) => {
    const v_now = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    v_now.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Date"), "now", []);
    const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_now.val, v_load_earlier_cooldown_until.val, "<");
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _p$9 = "[data-testid=\"mooncode-load-earlier\"]";
    const v_btn = _M0FP36vectie14moondesk_2dweb6bridge4call(v_list, "querySelector", [_p$9]);
    const _p$10 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_btn);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$10, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_btn, "disabled")))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    v_load_earlier_cooldown_until.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_now.val, 260);
    v_load_earlier_cooldown_until.val;
    v_prepend_anchor.val = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "scrollHeight", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_list, "scrollHeight") }, { _0: "scrollTop", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_list, "scrollTop") }], 2));
    v_prepend_anchor.val;
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_btn, "click", []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_trigger_progressive_load_earlier.val = _p$7;
  const _p$8 = (arg_0) => {
    const v_doc = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "document"));
    const v_session_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _p$9 = "[data-testid=\"mooncode-center\"]";
    const v_center = _M0FP36vectie14moondesk_2dweb6bridge10method__if(v_doc, "querySelector", [_p$9]);
    v_session_id.val = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_center, "dataset"), "sessionId"), () => {
      const _p$10 = "";
      return _p$10;
    });
    const _p$10 = ".code-workbench .mooncode-transcript-list";
    const v_list = _M0FP36vectie14moondesk_2dweb6bridge10method__if(v_doc, "querySelector", [_p$10]);
    const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_list);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$11)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _p$12 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_session_id.val, v_active_session_id.val);
    const v_session_changed = _p$12;
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_session_changed)) {
      v_active_session_id.val = v_session_id.val;
      v_active_session_id.val;
      v_pinned_to_bottom.val = true;
      v_pinned_to_bottom.val;
      v_user_scrolled_up.val = false;
      v_user_scrolled_up.val;
      v_prepend_anchor.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      v_prepend_anchor.val;
      v_previous_scroll_top.val = 0;
      v_previous_scroll_top.val;
      v_last_transcript_scroll_height.val = 0;
      v_last_transcript_scroll_height.val;
      v_last_transcript_count.val = 0;
      v_last_transcript_count.val;
    }
    const _p$13 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_list, "dataset"), "mdScrollBound"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$13)) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_list, "dataset");
      const _p$14 = "true";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "mdScrollBound", _p$14);
      const _p$15 = () => {
        v_last_user_scroll_gesture_at.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Date"), "now", []);
        v_last_user_scroll_gesture_at.val;
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      const v_mark_gesture = _p$15;
      const _p$16 = "wheel";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_list, "addEventListener", [_p$16, v_mark_gesture, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "passive", _1: true }], 1))]);
      const _p$17 = "touchstart";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_list, "addEventListener", [_p$17, v_mark_gesture, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "passive", _1: true }], 1))]);
      const _p$18 = "pointerdown";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_list, "addEventListener", [_p$18, v_mark_gesture, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "passive", _1: true }], 1))]);
      const _p$19 = "keydown";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_list, "addEventListener", [_p$19, v_mark_gesture]);
      const _p$20 = "scroll";
      const _p$21 = () => {
        const v_current_top = _M0FP36vectie14moondesk_2dweb6bridge3get(v_list, "scrollTop");
        const height = _M0FP36vectie14moondesk_2dweb6bridge3get(v_list, "scrollHeight");
        const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge6number(height) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_current_top);
        const _p$23 = _M0FP36vectie14moondesk_2dweb6bridge6number(_p$22) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_list, "clientHeight"));
        const v_distance = _p$23;
        const _p$24 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_distance, 96, "<=");
        const v_near_bottom = _p$24;
        const _p$25 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_previous_scroll_top.val) - _M0FP36vectie14moondesk_2dweb6bridge6number(4);
        const _p$26 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_current_top, _p$25, "<");
        const v_scrolled_up = _p$26;
        const _p$27 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Date"), "now", [])) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_last_user_scroll_gesture_at.val);
        const _p$28 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_p$27, 600, "<");
        const v_recent_user_gesture = _p$28;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_near_bottom)) {
          v_pinned_to_bottom.val = true;
          v_pinned_to_bottom.val;
          v_user_scrolled_up.val = false;
          v_user_scrolled_up.val;
        } else {
          const _p$29 = _M0FP36vectie14moondesk_2dweb6bridge5truth(v_scrolled_up);
          const _p$30 = _M0FP36vectie14moondesk_2dweb6bridge5truth(v_recent_user_gesture);
          const _p$31 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(height, v_last_transcript_scroll_height.val) || !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_list, "clientHeight"), last_viewport_height.val);
          if (_p$30 || _p$29 && !_p$31) {
            v_pinned_to_bottom.val = false;
            v_pinned_to_bottom.val;
            v_user_scrolled_up.val = true;
            v_user_scrolled_up.val;
          }
        }
        v_previous_scroll_top.val = v_current_top;
        v_previous_scroll_top.val;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_user_scrolled_up.val, () => {
          const _p$29 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_current_top, 140, "<=");
          return _p$29;
        }), () => {
          const _p$29 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_list, "scrollHeight"), _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_list, "clientHeight"), 40), ">");
          return _p$29;
        }))) {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_trigger_progressive_load_earlier.val, [v_list]);
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_list, "addEventListener", [_p$20, _p$21, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "passive", _1: true }], 1))]);
    }
    const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge4kind(_M0FP36vectie14moondesk_2dweb6bridge6global("ResizeObserver"));
    const _p$15 = "undefined";
    const _p$16 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_p$14, _p$15);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$16, () => {
      const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_observed_transcript_lists.val, "has", [v_list]));
      return _p$17;
    }))) {
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_observed_transcript_lists.val, "add", [v_list]);
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("ResizeObserver");
      const _p$17 = () => {
        _M0FP36vectie14moondesk_2dweb30workspace__motion__runtime__js10initializeN18pin__after__layoutS134(_env, v_list);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$17]), "observe", [v_list]);
    }
    const v_restoring_prepend = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Boolean"), [v_prepend_anchor.val]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_animate_new_transcript_items.val, [v_list, v_session_id.val, v_restoring_prepend]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_observe_tail_element.val, [v_list]);
    const v_count = _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_list, "children")) ? _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_list, "children"), "length") : 0;
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_prepend_anchor.val, () => {
      const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_list, "scrollHeight"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_prepend_anchor.val, "scrollHeight"));
      return _p$17;
    }))) {
      const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_list, "scrollHeight")) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_prepend_anchor.val, "scrollHeight"));
      const v_delta = _p$17;
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_list, "scrollTop", _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_prepend_anchor.val, "scrollTop"), v_delta));
      v_last_transcript_scroll_height.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_list, "scrollHeight");
      v_last_transcript_scroll_height.val;
      v_last_transcript_count.val = v_count;
      v_last_transcript_count.val;
      v_prepend_anchor.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      v_prepend_anchor.val;
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(v_session_changed, () => {
      const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_count, v_last_transcript_count.val);
      return _p$17;
    }), () => {
      const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_list, "scrollHeight"), v_last_transcript_scroll_height.val);
      return _p$17;
    }))) {
      v_last_transcript_count.val = v_count;
      v_last_transcript_count.val;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_pinned_to_bottom.val, () => {
        const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_prepend_anchor.val);
        return _p$17;
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(pin_bottom, [v_list]);
      } else {
        v_last_transcript_scroll_height.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_list, "scrollHeight");
        v_last_transcript_scroll_height.val;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_sync_transcript_scroll.val = _p$8;
  const _p$9 = (arg_0) => {
    const v_doc = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "document"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prefers_reduced_motion.val, []), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_doc, "documentElement"), "dataset"), "mdDisclosureBound")))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_doc, "documentElement"), "dataset"))) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_doc, "documentElement"), "dataset");
      const _p$10 = "true";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "mdDisclosureBound", _p$10);
    }
    const _p$10 = "click";
    const _p$11 = (v_event) => {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
      const _p$12 = ".mooncode-thinking-card > summary, .mooncode-activity-disclosure > summary, .mooncode-evidence > summary";
      const v_summary = _M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp, "closest", [_p$12]);
      const _p$13 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_summary);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$13)) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const v_details = _M0FP36vectie14moondesk_2dweb6bridge3get(v_summary, "parentElement");
      const _p$14 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_details);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$14, () => {
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_details, "tagName");
        const _p$15 = "DETAILS";
        const _p$16 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$15);
        return _p$16;
      }), () => {
        const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge4kind(_M0FP36vectie14moondesk_2dweb6bridge3get(v_details, "animate"));
        const _p$16 = "function";
        const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_p$15, _p$16);
        return _p$17;
      }))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_details, "_mdAnim"))) {
        const _bind = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_details, "_mdAnim"), "cancel", []);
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
      }
      const v_start_height = _M0FP36vectie14moondesk_2dweb6bridge3get(v_details, "offsetHeight");
      const v_is_closing = _M0FP36vectie14moondesk_2dweb6bridge3get(v_details, "open");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_is_closing)) {
        const v_end_height = _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_summary, "offsetHeight"), 2);
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_details, "style");
        const _p$15 = "hidden";
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "overflow", _p$15);
        const _p$16 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_start_height)}px`;
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "height", _1: _p$16 }], 1));
        const _p$17 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_end_height)}px`;
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$3, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "height", _1: _p$17 }], 1))]);
        const _tmp$5 = { _0: "duration", _1: 170 };
        const _p$18 = "cubic-bezier(.22, 1, .36, 1)";
        const v_anim = _M0FP36vectie14moondesk_2dweb6bridge4call(v_details, "animate", [_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, { _0: "easing", _1: _p$18 }], 2))]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_details, "_mdAnim", v_anim);
        const _p$19 = () => {
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_details, "open", false);
          const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_details, "style");
          const _p$20 = "";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$6, "overflow", _p$20);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_details, "_mdAnim", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_anim, "onfinish", _p$19);
        const _p$20 = () => {
          const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_details, "style");
          const _p$21 = "";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$6, "overflow", _p$21);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_details, "_mdAnim", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_anim, "oncancel", _p$20);
      } else {
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_details, "open", true);
        const v_end_height = _M0FP36vectie14moondesk_2dweb6bridge3get(v_details, "offsetHeight");
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_details, "style");
        const _p$15 = "hidden";
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "overflow", _p$15);
        const _p$16 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_start_height)}px`;
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "height", _1: _p$16 }], 1));
        const _p$17 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_end_height)}px`;
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$3, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "height", _1: _p$17 }], 1))]);
        const _tmp$5 = { _0: "duration", _1: 190 };
        const _p$18 = "cubic-bezier(.22, 1, .36, 1)";
        const v_anim = _M0FP36vectie14moondesk_2dweb6bridge4call(v_details, "animate", [_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, { _0: "easing", _1: _p$18 }], 2))]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_details, "_mdAnim", v_anim);
        const _p$19 = () => {
          const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_details, "style");
          const _p$20 = "";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$6, "overflow", _p$20);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_details, "_mdAnim", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
          const _p$21 = ".mooncode-transcript-list";
          const v_list = _M0FP36vectie14moondesk_2dweb6bridge4call(v_details, "closest", [_p$21]);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_list, () => v_pinned_to_bottom.val))) {
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_scroll_list_to_bottom.val, [v_list]);
          }
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_anim, "onfinish", _p$19);
        const _p$20 = () => {
          const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_details, "style");
          const _p$21 = "";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$6, "overflow", _p$21);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_details, "_mdAnim", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_anim, "oncancel", _p$20);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "addEventListener", [_p$10, _p$11]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_bind_smooth_disclosures.val = _p$9;
  const _env$2 = { _0: v_user_scrolled_up, _1: pin_bottom, _2: v_last_user_scroll_gesture_at, _3: v_pinned_to_bottom, _4: v_prepend_anchor };
  const _p$10 = (doc) => {
    const _p$11 = ".code-workbench .mooncode-input";
    const input = _M0FP36vectie14moondesk_2dweb6bridge10method__if(doc, "querySelector", [_p$11]);
    if (!_M0FP36vectie14moondesk_2dweb6bridge5truth(input) || _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(input, "dataset"), "mdSendBound"))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(input, "dataset");
    const _p$12 = "true";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "mdSendBound", _p$12);
    const _p$13 = "keydown";
    const _p$14 = (event) => {
      let _tmp$2;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(event, "key");
      const _p$15 = "Enter";
      if (_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$15)) {
        _tmp$2 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(event, "shiftKey")) && !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(event, "isComposing"));
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        _M0FP36vectie14moondesk_2dweb30workspace__motion__runtime__js10initializeN12resume__tailS135(_env$2);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(input, "addEventListener", [_p$13, _p$14]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_bind_composer_send.val = _p$10;
  const _p$11 = (arg_0) => {
    const v_win = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "window"));
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_win, () => {
      const _p$12 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_win, "self"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_win, "top"));
      return _p$12;
    })])));
    if (_bind.$tag === 1) {
      const _Ok = _bind;
      const _x = _Ok._0;
      if (_x.$tag === 1) {
        const _Some = _x;
        const _result = _Some._0;
        return _result;
      }
    } else {
      return true;
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_is_embedded_in_host.val = _p$11;
  const _p$12 = (arg_0) => {
    const v_win = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "window"));
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Boolean");
      const _p$13 = "(prefers-reduced-motion: reduce)";
      return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge10method__if(v_win, "matchMedia", [_p$13]), "matches")]));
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
      return false;
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_prefers_reduced_motion.val = _p$12;
  const _p$13 = (arg_0) => {
    const v_doc = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "document"));
    const _p$14 = ".title-bar .workspace-mode-toggle";
    const v_toggle = _M0FP36vectie14moondesk_2dweb6bridge10method__if(v_doc, "querySelector", [_p$14]);
    const _p$15 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_toggle);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$15)) {
      return false;
    }
    const _p$16 = ".mode-button.active";
    const v_active = _M0FP36vectie14moondesk_2dweb6bridge4call(v_toggle, "querySelector", [_p$16]);
    const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_active);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$17)) {
      return false;
    }
    const _p$18 = ".md-mode-indicator";
    let v_indicator = _M0FP36vectie14moondesk_2dweb6bridge4call(v_toggle, "querySelector", [_p$18]);
    const _p$19 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_indicator);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$19)) {
      const _p$20 = "span";
      v_indicator = _M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "createElement", [_p$20]);
      v_indicator;
      const _tmp = v_indicator;
      const _p$21 = "md-mode-indicator";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "className", _p$21);
      const _tmp$2 = v_indicator;
      const _p$22 = "aria-hidden";
      const _p$23 = "true";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "setAttribute", [_p$22, _p$23]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_toggle, "prepend", [v_indicator]);
    }
    const v_host_box = _M0FP36vectie14moondesk_2dweb6bridge4call(v_toggle, "getBoundingClientRect", []);
    const v_btn_box = _M0FP36vectie14moondesk_2dweb6bridge4call(v_active, "getBoundingClientRect", []);
    const _p$20 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_btn_box, "width"), 0, "<=");
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$20)) {
      return false;
    }
    const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_btn_box, "left")) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_host_box, "left"));
    const v_x = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$21, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_toggle, "scrollLeft"), () => 0));
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_indicator, "style");
    const _p$22 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_btn_box, "width"))}px`;
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "width", _p$22);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_indicator, "style");
    const _p$23 = `translateX(${_M0FP36vectie14moondesk_2dweb6bridge4text(v_x)}px)`;
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "transform", _p$23);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_indicator, "style");
    const _p$24 = "1";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "opacity", _p$24);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_toggle, "dataset");
    const _p$25 = "true";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$4, "indicatorReady", _p$25);
    return true;
  };
  v_sync_mode_indicator.val = _p$13;
  const _p$14 = (arg_0) => {
    const v_doc = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "document"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prefers_reduced_motion.val, []))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _p$15 = ".file-desk-main, .wiki-workspace, .mooncode-pane, .flow-workspace";
    const v_surface = _M0FP36vectie14moondesk_2dweb6bridge10method__if(v_doc, "querySelector", [_p$15]);
    const _p$16 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_surface);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$16)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const v_key = _M0FP36vectie14moondesk_2dweb6bridge3get(v_surface, "className");
    const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_key, v_last_surface_key.val);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$17)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    v_last_surface_key.val = v_key;
    v_last_surface_key.val;
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_surface, "dataset");
    const _p$18 = "true";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "mdEntering", _p$18);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("setTimeout");
    const _p$19 = () => {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_surface, "dataset"), "mdEntering");
      const _p$20 = "true";
      const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$20);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$21)) {
        _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge3get(v_surface, "dataset"), "mdEntering");
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$19, 260]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_pulse_destination_entrance.val = _p$14;
  const _p$15 = (arg_0) => {
    const v_doc = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "document"));
    const _p$16 = "[data-testid=\"wiki-chat-thread\"]";
    const v_thread = _M0FP36vectie14moondesk_2dweb6bridge10method__if(v_doc, "querySelector", [_p$16]);
    const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_thread);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$17)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _p$18 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_thread, "dataset"), "mdWikiScrollBound"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$18)) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_thread, "dataset");
      const _p$19 = "true";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "mdWikiScrollBound", _p$19);
      const _p$20 = () => {
        v_wiki_last_user_gesture_at.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Date"), "now", []);
        v_wiki_last_user_gesture_at.val;
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      const v_mark_gesture = _p$20;
      const _p$21 = "wheel";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_thread, "addEventListener", [_p$21, v_mark_gesture, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "passive", _1: true }], 1))]);
      const _p$22 = "touchstart";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_thread, "addEventListener", [_p$22, v_mark_gesture, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "passive", _1: true }], 1))]);
      const _p$23 = "pointerdown";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_thread, "addEventListener", [_p$23, v_mark_gesture, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "passive", _1: true }], 1))]);
      const _p$24 = "scroll";
      const _p$25 = () => {
        const v_current_top = _M0FP36vectie14moondesk_2dweb6bridge3get(v_thread, "scrollTop");
        const _p$26 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_thread, "scrollHeight")) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_current_top);
        const _p$27 = _M0FP36vectie14moondesk_2dweb6bridge6number(_p$26) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_thread, "clientHeight"));
        const v_distance = _p$27;
        const _p$28 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_distance, 84, "<=");
        const v_near_bottom = _p$28;
        const _p$29 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_wiki_previous_scroll_top.val) - _M0FP36vectie14moondesk_2dweb6bridge6number(4);
        const _p$30 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_current_top, _p$29, "<");
        const v_scrolled_up = _p$30;
        const _p$31 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Date"), "now", [])) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_wiki_last_user_gesture_at.val);
        const _p$32 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_p$31, 600, "<");
        const v_recent_gesture = _p$32;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_near_bottom)) {
          v_wiki_pinned_to_bottom.val = true;
          v_wiki_pinned_to_bottom.val;
        } else {
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(v_scrolled_up, () => v_recent_gesture))) {
            v_wiki_pinned_to_bottom.val = false;
            v_wiki_pinned_to_bottom.val;
          }
        }
        v_wiki_previous_scroll_top.val = v_current_top;
        v_wiki_previous_scroll_top.val;
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_thread, "addEventListener", [_p$24, _p$25, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "passive", _1: true }], 1))]);
    }
    const _p$19 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_thread, "scrollHeight"), v_wiki_last_scroll_height.val);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$19)) {
      v_wiki_last_scroll_height.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_thread, "scrollHeight");
      v_wiki_last_scroll_height.val;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_wiki_pinned_to_bottom.val)) {
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_thread, "scrollTop", _M0FP36vectie14moondesk_2dweb6bridge3get(v_thread, "scrollHeight"));
        v_wiki_previous_scroll_top.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_thread, "scrollTop");
        v_wiki_previous_scroll_top.val;
        const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("requestAnimationFrame");
        const _p$20 = () => {
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_wiki_pinned_to_bottom.val, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_thread, "isConnected")))) {
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_thread, "scrollTop", _M0FP36vectie14moondesk_2dweb6bridge3get(v_thread, "scrollHeight"));
            v_wiki_previous_scroll_top.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_thread, "scrollTop");
            v_wiki_previous_scroll_top.val;
          }
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_p$20]);
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_sync_wiki_chat_scroll.val = _p$15;
  const _p$16 = () => {
    v_scheduled.val = false;
    v_scheduled.val;
    const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge4kind(_M0FP36vectie14moondesk_2dweb6bridge6global("document"));
    const _p$18 = "undefined";
    const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_p$17, _p$18);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$19)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_is_embedded_in_host.val, []))) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "documentElement"), "dataset");
      const _p$20 = "moonproj";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "embedded", _p$20);
    }
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sync_mode_indicator.val, [_M0FP36vectie14moondesk_2dweb6bridge6global("document")]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_pulse_destination_entrance.val, [_M0FP36vectie14moondesk_2dweb6bridge6global("document")]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sync_transcript_scroll.val, [_M0FP36vectie14moondesk_2dweb6bridge6global("document")]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sync_wiki_chat_scroll.val, [_M0FP36vectie14moondesk_2dweb6bridge6global("document")]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_bind_composer_send.val, [_M0FP36vectie14moondesk_2dweb6bridge6global("document")]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_bind_smooth_disclosures.val, [_M0FP36vectie14moondesk_2dweb6bridge6global("document")]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_enhance.val = _p$16;
  const _p$17 = () => {
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_scheduled.val)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    v_scheduled.val = true;
    v_scheduled.val;
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(request_frame, [_M0FP36vectie14moondesk_2dweb6bridge6global("window"), v_enhance.val]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_schedule.val = _p$17;
  const _p$18 = () => {
    const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge4kind(_M0FP36vectie14moondesk_2dweb6bridge6global("document"));
    const _p$20 = "undefined";
    const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_p$19, _p$20);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$21)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_is_embedded_in_host.val, []))) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "documentElement"), "dataset");
      const _p$22 = "moonproj";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "embedded", _p$22);
    }
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_schedule.val, []);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$22 = "app";
    const v_root = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "getElementById", [_p$22]), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "body"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_root, () => {
      const _p$23 = _M0FP36vectie14moondesk_2dweb6bridge4kind(_M0FP36vectie14moondesk_2dweb6bridge6global("MutationObserver"));
      const _p$24 = "undefined";
      const _p$25 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_p$23, _p$24);
      return _p$25;
    }))) {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("MutationObserver");
      const _p$23 = (records) => {
        const tail = v_last_observed_tail.val;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_tail_resize_observer.val) && (!_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "hidden")) && (!_M0FP36vectie14moondesk_2dweb6bridge5truth(v_prepend_anchor.val) && (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(tail, "isConnected")) && _M0FP36vectie14moondesk_2dweb30workspace__motion__runtime__js23mutations__inside__tail(tail, records))))) {
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        }
        return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_schedule.val, []);
      };
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$23]);
      const _tmp$4 = { _0: "childList", _1: true };
      const _tmp$5 = { _0: "subtree", _1: true };
      const _tmp$6 = { _0: "characterData", _1: true };
      const _tmp$7 = { _0: "attributes", _1: true };
      const _p$24 = "class";
      const _p$25 = "aria-pressed";
      const _p$26 = "aria-selected";
      const _p$27 = "data-session-id";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "observe", [v_root, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, _tmp$6, _tmp$7, { _0: "attributeFilter", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$24, _p$25, _p$26, _p$27]) }], 5))]);
    }
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$23 = "click";
    const _p$24 = (event) => {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(event, "target");
      const _p$25 = "[data-testid=\"mooncode-send\"]:not(:disabled)";
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$3, "closest", [_p$25]))) {
        _M0FP36vectie14moondesk_2dweb30workspace__motion__runtime__js10initializeN12resume__tailS135(_env$2);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "addEventListener", [_p$23, _p$24, true]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$25 = "click";
    const _p$26 = (v_event) => {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
      const _p$27 = "[data-testid=\"mooncode-load-earlier\"]";
      const v_load_earlier = _M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$4, "closest", [_p$27]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_load_earlier)) {
        const _p$28 = ".mooncode-transcript-list";
        const v_list = _M0FP36vectie14moondesk_2dweb6bridge4call(v_load_earlier, "closest", [_p$28]);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_list, () => {
          const _p$29 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_prepend_anchor.val);
          return _p$29;
        }))) {
          v_prepend_anchor.val = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "scrollHeight", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_list, "scrollHeight") }, { _0: "scrollTop", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_list, "scrollTop") }], 2));
          v_prepend_anchor.val;
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
      const _p$28 = ".wiki-chat-composer button[type=\"submit\"]";
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$5, "closest", [_p$28]))) {
        v_wiki_pinned_to_bottom.val = true;
        v_wiki_pinned_to_bottom.val;
      }
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
      const _p$29 = "[data-testid=\"moonclaw-open-moongate\"]";
      const v_moongate_link = _M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$6, "closest", [_p$29]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_moongate_link, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_moongate_link, "href")))) {
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_is_embedded_in_host.val, []), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "parent")), () => {
          const _p$30 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "parent"), _M0FP36vectie14moondesk_2dweb6bridge6global("window"));
          return _p$30;
        }))) {
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
          const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "parent");
          const _p$30 = "moonsuite:open-url";
          const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "type", _1: _p$30 }, { _0: "url", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_moongate_link, "href") }], 2));
          const _p$31 = "*";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "postMessage", [_tmp$8, _p$31]);
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
      const _p$30 = "a[href]";
      const v_anchor = _M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$7, "closest", [_p$30]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_anchor, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_anchor, "href")), () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_is_embedded_in_host.val, [])), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "parent")), () => {
        const _p$31 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "parent"), _M0FP36vectie14moondesk_2dweb6bridge6global("window"));
        return _p$31;
      }))) {
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$31 = "^http:\\/\\/127\\.0\\.0\\.1:4173\\b";
        const _p$32 = "";
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$8, [_p$31, _p$32]), "test", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_anchor, "href")]))) {
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
          const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "parent");
          const _p$33 = "moonsuite:navigate";
          const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "type", _1: _p$33 }, { _0: "url", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_anchor, "href") }], 2));
          const _p$34 = "*";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "postMessage", [_tmp$10, _p$34]);
        }
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "addEventListener", [_p$25, _p$26]);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$27 = "resize";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "addEventListener", [_p$27, v_schedule.val]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_install_workspace_motion.val = _p$18;
  v_scheduled.val = false;
  const _p$19 = "";
  v_last_surface_key.val = _p$19;
  v_pinned_to_bottom.val = true;
  const _p$20 = "";
  v_active_session_id.val = _p$20;
  v_last_transcript_scroll_height.val = 0;
  v_last_transcript_count.val = 0;
  v_prepend_anchor.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
  v_user_scrolled_up.val = false;
  v_load_earlier_cooldown_until.val = 0;
  v_last_observed_tail.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
  v_tail_resize_observer.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
  v_previous_scroll_top.val = 0;
  v_last_user_scroll_gesture_at.val = 0;
  v_seen_transcript_keys.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
  v_observed_transcript_lists.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("WeakSet"), []);
  v_wiki_pinned_to_bottom.val = true;
  v_wiki_previous_scroll_top.val = 0;
  v_wiki_last_scroll_height.val = 0;
  v_wiki_last_user_gesture_at.val = 0;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "isEmbeddedInHost", _1: v_is_embedded_in_host.val }, { _0: "syncModeIndicator", _1: v_sync_mode_indicator.val }, { _0: "installWorkspaceMotion", _1: v_install_workspace_motion.val }], 3));
}

const deskModule = _M0FP36vectie14moondesk_2dweb30workspace__motion__runtime__js10initialize({"requestWorkspaceFrame": deskImport0["requestWorkspaceFrame"]});
export const isEmbeddedInHost = deskModule["isEmbeddedInHost"];
export const syncModeIndicator = deskModule["syncModeIndicator"];
export const installWorkspaceMotion = deskModule["installWorkspaceMotion"];
