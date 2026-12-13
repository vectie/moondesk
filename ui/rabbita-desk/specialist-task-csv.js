// Generated from ui/desk-web/specialist_task_csv_js/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "./specialist-task-form.js"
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
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None() {}
_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__ = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None();
function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some.prototype.$tag = 1;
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
function _M0FP36vectie14moondesk_2dweb25specialist__task__csv__js10initialize(bindings) {
  const v_task_csv_limits = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_parse_task_csv = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_inspect_task_csv = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = (v_source, arg_1) => {
    const v_source$2 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(v_source);
    const v_separator = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => {
      const _p$3 = ",";
      return _p$3;
    });
    const _p$3 = ",";
    const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_separator, _p$3);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$4, () => {
      const _p$5 = "\t";
      const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_separator, _p$5);
      return _p$6;
    }))) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$5 = "Use a comma or tab table separator.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$5]));
    }
    const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge4kind(v_source$2.val);
    const _p$6 = "string";
    const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_p$5, _p$6);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$7, () => {
      const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source$2.val, "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_task_csv_limits.val, "bytes"), ">");
      return _p$8;
    }), () => {
      const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("TextEncoder"), []), "encode", [v_source$2.val]), "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_task_csv_limits.val, "bytes"), ">");
      return _p$8;
    }))) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$8 = "Choose a UTF-8 CSV no larger than 512 KiB.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$8]));
    }
    const _tmp = v_source$2.val;
    const _p$8 = "\u0000";
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "includes", [_p$8]))) {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$9 = "CSV cannot contain NUL characters.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$9]));
    }
    const _tmp$2 = v_source$2.val;
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$9 = "^\\uFEFF";
    const _p$10 = "";
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$9, _p$10]);
    const _p$11 = "";
    v_source$2.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "replace", [_tmp$4, _p$11]);
    v_source$2.val;
    const v_records = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const v_row = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge4list([]));
    const _p$12 = "";
    const v_value = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$12);
    const _p$13 = "start";
    const v_mode = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$13);
    const _p$14 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_row.val, "push", [v_value.val]);
      const _p$15 = "";
      v_value.val = _p$15;
      v_value.val;
      const _p$16 = "start";
      v_mode.val = _p$16;
      v_mode.val;
      const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row.val, "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_task_csv_limits.val, "columns"), ">");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$17)) {
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$18 = "CSV supports at most 32 columns.";
        return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$18]));
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_cell = _p$14;
    const _p$15 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_cell, []);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_records, "push", [v_row.val]);
      v_row.val = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
      v_row.val;
      const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_records, "length"), _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_task_csv_limits.val, "rows"), 1), ">");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$16)) {
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$17 = "CSV supports at most 100 task rows plus a header.";
        return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$17]));
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_record = _p$15;
    const v_i = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    while (true) {
      const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_i.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_source$2.val, "length"), "<");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$16)) {
        const v_char = _M0FP36vectie14moondesk_2dweb6bridge3get(v_source$2.val, _M0FP36vectie14moondesk_2dweb6bridge4text(v_i.val));
        const _tmp$5 = v_mode.val;
        const _p$17 = "quoted";
        const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$5, _p$17);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$18)) {
          const _p$19 = "\"";
          const _p$20 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_char, _p$19);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$20)) {
            const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_source$2.val, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_i.val, 1)));
            const _p$21 = "\"";
            const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$6, _p$21);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$22)) {
              const _tmp$7 = v_value.val;
              const _p$23 = "\"";
              v_value.val = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$7, _p$23);
              v_value.val;
              v_i.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_i.val, 1);
              v_i.val;
            } else {
              const _p$23 = "closed";
              v_mode.val = _p$23;
              v_mode.val;
            }
          } else {
            v_value.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_value.val, v_char);
            v_value.val;
          }
        } else {
          const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_char, v_separator);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$19)) {
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_cell, []);
          } else {
            const _p$20 = "\r";
            const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_char, _p$20);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$21, () => {
              const _p$22 = "\n";
              const _p$23 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_char, _p$22);
              return _p$23;
            }))) {
              _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_record, []);
              const _p$22 = "\r";
              const _p$23 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_char, _p$22);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$23, () => {
                const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_source$2.val, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_i.val, 1)));
                const _p$24 = "\n";
                const _p$25 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$6, _p$24);
                return _p$25;
              }))) {
                v_i.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_i.val, 1);
                v_i.val;
              }
            } else {
              const _p$22 = "\"";
              const _p$23 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_char, _p$22);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$23, () => {
                const _tmp$6 = v_mode.val;
                const _p$24 = "start";
                const _p$25 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$6, _p$24);
                return _p$25;
              }))) {
                const _p$24 = "quoted";
                v_mode.val = _p$24;
                v_mode.val;
              } else {
                const _tmp$6 = v_mode.val;
                const _p$24 = "closed";
                const _p$25 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$6, _p$24);
                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$25, () => {
                  const _p$26 = "\"";
                  const _p$27 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_char, _p$26);
                  return _p$27;
                }))) {
                  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
                  const _p$26 = `Malformed CSV quoting in record ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_records, "length"), 1))}.`;
                  return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$7, [_p$26]));
                }
                v_value.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_value.val, v_char);
                v_value.val;
                const _p$26 = "plain";
                v_mode.val = _p$26;
                v_mode.val;
              }
            }
          }
        }
        v_i.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_i.val, 1);
        v_i.val;
        continue;
      } else {
        break;
      }
    }
    const _tmp$5 = v_mode.val;
    const _p$16 = "quoted";
    const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$5, _p$16);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$17)) {
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$18 = "CSV has an unclosed quoted cell.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_p$18]));
    }
    const _tmp$6 = v_mode.val;
    const _p$18 = "start";
    const _p$19 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$6, _p$18);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$19, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_row.val, "length")), () => v_value.val))) {
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_record, []);
    }
    const _p$20 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_records, "length"), 2, "<");
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$20)) {
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$21 = "CSV needs a header and at least one task row.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$7, [_p$21]));
    }
    const v_headers = _M0FP36vectie14moondesk_2dweb6bridge4call(v_records, "shift", []);
    const _p$21 = (v_header) => {
      const _p$22 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_header, "trim", []));
      return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$22, () => {
        const _p$23 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_header, "length"), 200, ">");
        return _p$23;
      });
    };
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(v_headers, "some", [_p$21]), () => {
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("Set");
      const _p$22 = (v_header) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_header, "trim", []);
      const _p$23 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$7, [_M0FP36vectie14moondesk_2dweb6bridge4call(v_headers, "map", [_p$22])]), "size"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_headers, "length"));
      return _p$23;
    }))) {
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$22 = "CSV headers must be nonblank, distinct names of at most 200 characters.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$7, [_p$22]));
    }
    const _tmp$7 = { _0: "headers", _1: v_headers };
    const _p$22 = (v_cells, v_index) => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "number", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(v_index, 2) }, { _0: "cells", _1: v_cells }], 2));
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, { _0: "rows", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(v_records, "map", [_p$22]) }], 2));
  };
  v_parse_task_csv.val = _p$2;
  const _p$3 = (v_form, v_csv, v_mapping, arg_3) => {
    const v_corrections = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_3, () => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    const v_keys = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "taskInputKeys"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_form, "template")]);
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_keys);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_2494 = _bind$3[_];
        const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "hasOwn", [v_mapping, item_2494]));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$4, () => {
          const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), "isInteger", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_mapping, _M0FP36vectie14moondesk_2dweb6bridge4text(item_2494))]));
          return _p$5;
        }), () => {
          const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_mapping, _M0FP36vectie14moondesk_2dweb6bridge4text(item_2494)), 0, "<");
          return _p$5;
        }), () => {
          const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_mapping, _M0FP36vectie14moondesk_2dweb6bridge4text(item_2494)), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "headers"), "length"), ">=");
          return _p$5;
        }))) {
          const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$5 = `Map ${_M0FP36vectie14moondesk_2dweb6bridge4text(item_2494)} to a CSV column before inspecting rows.`;
          return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$5]));
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "rows");
    const _p$4 = (v_row, v_index) => {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
      const _p$5 = (v_key) => _M0FP36vectie14moondesk_2dweb6bridge4list([v_key, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "cells"), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_mapping, _M0FP36vectie14moondesk_2dweb6bridge4text(v_key))))]);
      const v_original_values = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "fromEntries", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_keys, "map", [_p$5])]);
      const v_correction = _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "hasOwn", [v_corrections, v_index])) ? _M0FP36vectie14moondesk_2dweb6bridge3get(v_corrections, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index)) : _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_correction, () => {
        const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge4kind(v_correction);
        const _p$7 = "object";
        const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_p$6, _p$7);
        return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$8, () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "isArray", [v_correction])), () => {
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [v_correction]);
          const _p$9 = (v_key) => {
            const _p$10 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_keys, "includes", [v_key]));
            return _p$10;
          };
          return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "some", [_p$9]);
        });
      }))) {
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$6 = "Row corrections contain an unknown task input. Reset the corrections and retry.";
        return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$6]));
      }
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
      const _p$6 = (v_key) => _M0FP36vectie14moondesk_2dweb6bridge4list([v_key, _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_correction, () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "hasOwn", [v_correction, v_key]))) ? _M0FP36vectie14moondesk_2dweb6bridge3get(v_correction, _M0FP36vectie14moondesk_2dweb6bridge4text(v_key)) : _M0FP36vectie14moondesk_2dweb6bridge3get(v_original_values, _M0FP36vectie14moondesk_2dweb6bridge4text(v_key))]);
      const v_values = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "fromEntries", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_keys, "map", [_p$6])]);
      const _p$7 = (v_key) => {
        const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_values, _M0FP36vectie14moondesk_2dweb6bridge4text(v_key)), _M0FP36vectie14moondesk_2dweb6bridge3get(v_original_values, _M0FP36vectie14moondesk_2dweb6bridge4text(v_key)));
        return _p$8;
      };
      const v_corrected = _M0FP36vectie14moondesk_2dweb6bridge4call(v_keys, "filter", [_p$7]);
      let v_errors;
      const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "cells"), "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "headers"), "length"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
        v_errors = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
      } else {
        const _p$9 = `Expected ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "headers"), "length"))} cells; found ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "cells"), "length"))}.`;
        v_errors = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$9]);
      }
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_errors, "push", _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "taskInputErrors"), [v_form, v_values])])]));
      const _p$9 = "";
      const v_task = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$9);
      const _p$10 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_errors, "length"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$10)) {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
          v_task.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "fillTaskForm"), [v_form, v_values]);
          v_task.val;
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
          const _Err = _bind$4;
          const _failure = _Err._0;
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_errors, "push", [_M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "message")]);
        }
      }
      return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "number", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "number") }, { _0: "originalValues", _1: v_original_values }, { _0: "values", _1: v_values }, { _0: "corrected", _1: v_corrected }, { _0: "errors", _1: v_errors }, { _0: "task", _1: v_task.val }], 6));
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "map", [_p$4]);
  };
  v_inspect_task_csv.val = _p$3;
  const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
  const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge6number(512) * _M0FP36vectie14moondesk_2dweb6bridge6number(1024);
  v_task_csv_limits.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "freeze", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bytes", _1: _p$4 }, { _0: "rows", _1: 100 }, { _0: "columns", _1: 32 }], 3))]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "taskCsvLimits", _1: v_task_csv_limits.val }, { _0: "parseTaskCsv", _1: v_parse_task_csv.val }, { _0: "inspectTaskCsv", _1: v_inspect_task_csv.val }], 3));
}

const deskModule = _M0FP36vectie14moondesk_2dweb25specialist__task__csv__js10initialize({"taskInputKeys": deskImport0["taskInputKeys"], "taskInputErrors": deskImport0["taskInputErrors"], "fillTaskForm": deskImport0["fillTaskForm"]});
export const taskCsvLimits = deskModule["taskCsvLimits"];
export const parseTaskCsv = deskModule["parseTaskCsv"];
export const inspectTaskCsv = deskModule["inspectTaskCsv"];
