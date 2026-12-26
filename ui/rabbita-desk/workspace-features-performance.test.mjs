// Generated from ui/desk-web/workspace_features_performance_test_mjs/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "node:assert/strict"
import * as deskImport1 from "node:test"
import * as deskImport2 from "node:perf_hooks"
import * as deskImport3 from "./workspace-features-runtime.js"
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
var _M0MPC16double6Double8mod__ffi = (a, b) => (a % b);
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
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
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
function _M0IPC16double6DoublePB3Mod3mod(self, other) {
  return _M0MPC16double6Double8mod__ffi(self, other);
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
function _M0FP36vectie14moondesk_2dweb6bridge15factory_2einner(build, base) {
  const host = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "bind", [_M0FP36vectie14moondesk_2dweb6bridge11null__value]);
  const proto = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "create", [_M0FP36vectie14moondesk_2dweb6bridge3get(base, "prototype")]);
  _M0FP36vectie14moondesk_2dweb6bridge3put(host, "prototype", proto);
  const _p$2 = (_discard_, args) => {
    const instance = build(args);
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "setPrototypeOf", [instance, proto]);
  };
  const init = _p$2;
  return _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Proxy"), [host, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "construct", _1: init }], 1))]);
}
function _M0FP36vectie14moondesk_2dweb6bridge7factory(build, base$46$opt) {
  let base;
  if (base$46$opt.$tag === 1) {
    const _Some = base$46$opt;
    base = _Some._0;
  } else {
    base = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
  }
  return _M0FP36vectie14moondesk_2dweb6bridge15factory_2einner(build, base);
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
function _M0FP36vectie14moondesk_2dweb43workspace__features__performance__test__mjs10initialize(bindings) {
  const v__fake_element = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_with_fake_chat_dom = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = (v_children, v_body) => {
    const v_prior_element = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "HTMLElement");
    const v_prior_document = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "document");
    const _tmp = v__fake_element.val;
    const _p$3 = "";
    const _p$4 = "";
    const v_thread = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$3, _p$4]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_thread, "children", v_children);
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "HTMLElement", v__fake_element.val);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("globalThis");
    const _p$5 = (v_selector) => {
      const _p$6 = "[data-testid=\"wiki-chat-thread\"]";
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_selector, _p$6);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
        return v_thread;
      } else {
        return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      }
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "document", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "querySelector", _1: _p$5 }], 1)));
    const outcome = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_body, [v_thread])));
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "HTMLElement", v_prior_element);
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "document", v_prior_document);
    if (outcome.$tag === 1) {
      const _Ok = outcome;
      const _x = _Ok._0;
      if (_x.$tag === 1) {
        const _Some = _x;
        const _result = _Some._0;
        return _result;
      }
    } else {
      const _Err = outcome;
      const _failure = _Err._0;
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_failure);
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_with_fake_chat_dom.val = _p$2;
  v__fake_element.val = _M0FP36vectie14moondesk_2dweb6bridge7factory((arguments$$) => {
    const instance_278 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "create", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "prototype")]);
    const _p$3 = (v_selector) => {
      const _p$4 = ":scope > p";
      const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_selector, _p$4);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
        return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "textContent", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(instance_278, "content") }], 1));
      } else {
        return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      }
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(instance_278, "querySelector", _p$3);
    const _p$4 = (v_role, v_content, arg_2) => {
      const v_fragment = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_2, () => false);
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_278, "children", _M0FP36vectie14moondesk_2dweb6bridge4list([]));
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_278, "dataset", _M0FP36vectie14moondesk_2dweb6bridge5truth(v_fragment) ? _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "kind", _1: v_role }, { _0: "payload", _1: v_content }], 2)) : _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "chatRole", _1: v_role }], 1)));
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_278, "content", v_content);
      const _p$5 = (v_value) => {
        let _tmp;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_fragment)) {
          const _p$6 = "wiki-chat-fragment";
          _tmp = _p$6;
        } else {
          const _p$6 = "wiki-chat-message";
          _tmp = _p$6;
        }
        const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_value, _tmp);
        return _p$6;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_278, "classList", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "contains", _1: _p$5 }], 1)));
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_p$4, arguments$$);
    return instance_278;
  }, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$3 = "1 MiB streamed answer fingerprint remains suffix-bounded";
  const _p$4 = () => {
    const _p$5 = "x";
    const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge6number(1024) * _M0FP36vectie14moondesk_2dweb6bridge6number(1024);
    const v_response = _M0FP36vectie14moondesk_2dweb6bridge4call(_p$5, "repeat", [_p$6]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 239 }], 1));
    const _p$7 = (_v__, v_index) => {
      let _tmp$4;
      const _p$8 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moondesk_2dweb6bridge6number(v_index), _M0FP36vectie14moondesk_2dweb6bridge6number(2));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
        const _p$9 = "assistant";
        _tmp$4 = _p$9;
      } else {
        const _p$9 = "user";
        _tmp$4 = _p$9;
      }
      const _tmp$5 = { _0: "role", _1: _tmp$4 };
      const _p$9 = `message ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_index)}`;
      return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, { _0: "content", _1: _p$9 }], 2));
    };
    const v_chat = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "from", [_tmp$3, _p$7]);
    const _p$8 = "assistant-stream";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_chat, "push", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "role", _1: _p$8 }, { _0: "content", _1: v_response }], 2))]);
    const v_started = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "performance"), "now", []);
    const _p$9 = "";
    let v_fingerprint = _p$9;
    let v_index = 0;
    while (true) {
      const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index, 1000, "<");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$10)) {
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "conversationPersistenceFingerprint");
        const _p$11 = "task";
        const _p$12 = "documents/large.docx";
        const _p$13 = "working";
        v_fingerprint = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$11, _p$12, _p$13, v_chat]);
        v_fingerprint;
        v_index = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index, 1);
        v_index;
        continue;
      } else {
        break;
      }
    }
    const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "performance"), "now", [])) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_started);
    const v_elapsed = _p$10;
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$5 = v_fingerprint;
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$11 = "1048576";
    const _p$12 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "match", [_tmp$5, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_p$11, _p$12])]);
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_elapsed, 250, "<");
    const _p$14 = `suffix fingerprint took ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(v_elapsed, "toFixed", [1]))} ms`;
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "ok", [_p$13, _p$14]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_p$3, _p$4]);
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$5 = "hundreds of typed locations are parsed without transcript inference";
  const _p$6 = () => {
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 600 }], 1));
    const _p$7 = (_v__, v_index) => {
      let _tmp$5;
      const _p$8 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moondesk_2dweb6bridge6number(v_index), _M0FP36vectie14moondesk_2dweb6bridge6number(2));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
        const _p$9 = "source_ref";
        _tmp$5 = _p$9;
      } else {
        const _p$9 = "artifact_ref";
        _tmp$5 = _p$9;
      }
      const _tmp$6 = { _0: "role", _1: _tmp$5 };
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
      let _tmp$8;
      const _p$9 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moondesk_2dweb6bridge6number(v_index), _M0FP36vectie14moondesk_2dweb6bridge6number(2));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$9)) {
        const _p$10 = "documents/forecast.xlsx";
        const _tmp$9 = { _0: "workspace_path", _1: _p$10 };
        const _p$11 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moondesk_2dweb6bridge6number(v_index), _M0FP36vectie14moondesk_2dweb6bridge6number(8));
        const _p$12 = `Sheet ${_M0FP36vectie14moondesk_2dweb6bridge4text(_p$11)}`;
        const _tmp$10 = { _0: "sheet", _1: _p$12 };
        const _p$13 = `A${_M0FP36vectie14moondesk_2dweb6bridge4text(v_index)}:D${_M0FP36vectie14moondesk_2dweb6bridge4text(v_index)}`;
        const _tmp$11 = { _0: "cell_range", _1: _p$13 };
        const _p$14 = `Citation ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_index)}`;
        _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$9, _tmp$10, _tmp$11, { _0: "label", _1: _p$14 }], 4));
      } else {
        const _p$10 = `outputs/artifact-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_index)}.xlsx`;
        const _tmp$9 = { _0: "path", _1: _p$10 };
        const _p$11 = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
        _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$9, { _0: "mime_type", _1: _p$11 }], 2));
      }
      return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, { _0: "content", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "stringify", [_tmp$8]) }], 2));
    };
    const v_chat = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "from", [_tmp$4, _p$7]);
    const v_started = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "performance"), "now", []);
    const v_sources = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "typedSourceEntries"), [v_chat]);
    const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "performance"), "now", [])) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_started);
    const v_elapsed = _p$8;
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_sources, "length"), 600]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_sources, _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "location"), "sheet");
    const _p$9 = "Sheet 1";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "equal", [_tmp$6, _p$9]);
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_elapsed, 250, "<");
    const _p$11 = `typed source parsing took ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(v_elapsed, "toFixed", [1]))} ms`;
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "ok", [_p$10, _p$11]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$5, _p$6]);
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$7 = "240-message projection updates only the streamed tail";
  const _p$8 = () => {
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 240 }], 1));
    const _p$9 = (_v__, v_index) => {
      const _tmp$6 = v__fake_element.val;
      let _tmp$7;
      const _p$10 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moondesk_2dweb6bridge6number(v_index), _M0FP36vectie14moondesk_2dweb6bridge6number(2));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$10)) {
        const _p$11 = "assistant";
        _tmp$7 = _p$11;
      } else {
        const _p$11 = "user";
        _tmp$7 = _p$11;
      }
      const _tmp$8 = _tmp$7;
      const _p$11 = `message ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_index)}`;
      return _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_tmp$8, _p$11]);
    };
    const v_nodes = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "from", [_tmp$5, _p$9]);
    const _tmp$6 = v_with_fake_chat_dom.val;
    const _p$10 = () => {
      const _p$11 = "task-long";
      const _tmp$7 = { _0: "task_id", _1: _p$11 };
      const _tmp$8 = { _0: "chat_count", _1: 240 };
      const _p$12 = "0";
      const _tmp$9 = { _0: "chat_revision", _1: _p$12 };
      const _p$13 = "assistant-stream";
      const _tmp$10 = { _0: "chat_tail_role", _1: _p$13 };
      const _p$14 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
      let v_state = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$8, _tmp$9, _tmp$10, { _0: "chat_tail_bytes", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_nodes, "at", [_p$14]), "content"), "length") }], 5));
      const _p$15 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
      const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_nodes, "at", [_p$15]), "dataset");
      const _p$16 = "assistant-stream";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$11, "chatRole", _p$16);
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "projectChatFromDom");
      const _tmp$13 = v_state;
      const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
      const _p$17 = "";
      let v_chat = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [_tmp$13, _tmp$14, _p$17]);
      let v_fingerprint = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "chatProjectionFingerprint"), [v_state]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_chat, "length"), 240]);
      const first = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(v_nodes, 0);
      const classes = _M0FP36vectie14moondesk_2dweb6bridge3get(first, "classList");
      const contains = _M0FP36vectie14moondesk_2dweb6bridge3get(classes, "contains");
      const scans = new _M0TPB8MutLocalGiE(0);
      const _p$18 = (name) => {
        scans.val = scans.val + 1 | 0;
        return _M0FP36vectie14moondesk_2dweb6bridge6invoke(contains, [name]);
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(classes, "contains", _p$18);
      const _p$19 = "x";
      const _p$20 = _M0FP36vectie14moondesk_2dweb6bridge6number(1024) * _M0FP36vectie14moondesk_2dweb6bridge6number(1024);
      const v_large = _M0FP36vectie14moondesk_2dweb6bridge4call(_p$19, "repeat", [_p$20]);
      const _p$21 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge4call(v_nodes, "at", [_p$21]), "content", v_large);
      const object_3495 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_3495, v_state]);
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_3495, "chat_tail_bytes", _M0FP36vectie14moondesk_2dweb6bridge3get(v_large, "length"));
      v_state = object_3495;
      v_state;
      const v_started = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "performance"), "now", []);
      let v_index = 0;
      while (true) {
        const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index, 1000, "<");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$22)) {
          const _p$23 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
          const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_nodes, "at", [_p$23]);
          const _p$24 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_large)}${_M0FP36vectie14moondesk_2dweb6bridge4text(v_index)}`;
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$15, "content", _p$24);
          const object_3691 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_3691, v_state]);
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_3691, "chat_revision", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge3add(v_index, 1)]));
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_3691, "chat_tail_bytes", _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_large, "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [v_index]), "length")));
          v_state = object_3691;
          v_state;
          const v_next_fingerprint = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "chatProjectionFingerprint"), [v_state]);
          v_chat = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "projectChatFromDom"), [v_state, v_chat, v_fingerprint]);
          v_chat;
          v_fingerprint = v_next_fingerprint;
          v_fingerprint;
          v_index = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index, 1);
          v_index;
          continue;
        } else {
          break;
        }
      }
      const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "performance"), "now", [])) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_started);
      const v_elapsed = _p$22;
      const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$16 = v_chat;
      const _p$23 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
      const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "at", [_p$23]), "content");
      const _p$24 = "999";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "equal", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "endsWith", [_p$24]), true]);
      const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$25 = scans.val;
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$18, "equal", [_p$25, 0]);
      const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$26 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_elapsed, 250, "<");
      const _p$27 = `tail projection took ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(v_elapsed, "toFixed", [1]))} ms`;
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$19, "ok", [_p$26, _p$27]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [v_nodes, _p$10]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$7, _p$8]);
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$9 = "rapid conversation replacement remains bounded at the visible transcript policy";
  const _p$10 = () => {
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 240 }], 1));
    const _p$11 = (_v__, v_index) => {
      const _tmp$7 = v__fake_element.val;
      let _tmp$8;
      const _p$12 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moondesk_2dweb6bridge6number(v_index), _M0FP36vectie14moondesk_2dweb6bridge6number(2));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$12)) {
        const _p$13 = "assistant";
        _tmp$8 = _p$13;
      } else {
        const _p$13 = "user";
        _tmp$8 = _p$13;
      }
      const _tmp$9 = _tmp$8;
      const _p$13 = `file-a message ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_index)}`;
      return _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$7, [_tmp$9, _p$13]);
    };
    const v_nodes = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "from", [_tmp$6, _p$11]);
    const _tmp$7 = v_with_fake_chat_dom.val;
    const _p$12 = (v_thread) => {
      let v_chat = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
      const _p$13 = "";
      let v_fingerprint = _p$13;
      const v_started = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "performance"), "now", []);
      const v_switch_index = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
      while (true) {
        const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_switch_index.val, 80, "<");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$14)) {
          const _p$15 = (_v_node, v_index) => {
            const _tmp$8 = v__fake_element.val;
            let _tmp$9;
            const _p$16 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moondesk_2dweb6bridge6number(v_index), _M0FP36vectie14moondesk_2dweb6bridge6number(2));
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$16)) {
              const _p$17 = "assistant";
              _tmp$9 = _p$17;
            } else {
              const _p$17 = "user";
              _tmp$9 = _p$17;
            }
            const _tmp$10 = _tmp$9;
            const _p$17 = `file-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_switch_index.val)} message ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_index)}`;
            return _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$8, [_tmp$10, _p$17]);
          };
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_thread, "children", _M0FP36vectie14moondesk_2dweb6bridge4call(v_nodes, "map", [_p$15]));
          const _p$16 = `task-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_switch_index.val)}`;
          const _tmp$8 = { _0: "task_id", _1: _p$16 };
          const _tmp$9 = { _0: "chat_count", _1: 240 };
          const _tmp$10 = { _0: "chat_revision", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [v_switch_index.val]) };
          const _p$17 = "assistant";
          const _tmp$11 = { _0: "chat_tail_role", _1: _p$17 };
          const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_thread, "children");
          const _p$18 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
          const v_state = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, _tmp$9, _tmp$10, _tmp$11, { _0: "chat_tail_bytes", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "at", [_p$18]), "content"), "length") }], 5));
          v_chat = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "projectChatFromDom"), [v_state, v_chat, v_fingerprint]);
          v_chat;
          v_fingerprint = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "chatProjectionFingerprint"), [v_state]);
          v_fingerprint;
          v_switch_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_switch_index.val, 1);
          v_switch_index.val;
          continue;
        } else {
          break;
        }
      }
      const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "performance"), "now", [])) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_started);
      const v_elapsed = _p$14;
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$9 = v_chat;
      const _p$15 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "at", [_p$15]), "content");
      const _p$16 = "file-79 message 239";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "equal", [_tmp$10, _p$16]);
      const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_elapsed, 250, "<");
      const _p$18 = `rapid replacement took ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(v_elapsed, "toFixed", [1]))} ms`;
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "ok", [_p$17, _p$18]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [v_nodes, _p$12]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$9, _p$10]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moondesk_2dweb43workspace__features__performance__test__mjs10initialize({"assert": deskImport0["default"], "test": deskImport1["default"], "performance": deskImport2["performance"], "chatProjectionFingerprint": deskImport3["chatProjectionFingerprint"], "conversationPersistenceFingerprint": deskImport3["conversationPersistenceFingerprint"], "projectChatFromDom": deskImport3["projectChatFromDom"], "typedSourceEntries": deskImport3["typedSourceEntries"]});
