// Generated from ui/desk-web/code_workbench_resize_test_mjs/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "node:test"
import * as deskImport1 from "node:assert/strict"
import * as deskImport2 from "jsdom"
import * as deskImport3 from "./code-workbench-resize.js"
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
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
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
function _M0FP36vectie14moondesk_2dweb6bridge10invoke__if(target, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7present(target) ? _M0FP36vectie14moondesk_2dweb6bridge6invoke(target, args) : _M0FP36vectie14moondesk_2dweb6bridge7missing;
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
function _M0FP36vectie14moondesk_2dweb34code__workbench__resize__test__mjs10initialize(bindings) {
  const v_fixture = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = () => {
    const v_key = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "JSDOM");
    const _p$3 = "<main class=\"code-main\" data-navigation=\"open\"><aside class=\"mooncode-rail\" id=\"code-chat-navigation\"></aside><section class=\"mooncode-center\" data-workbench-focus=\"split\"><div class=\"code-workbench\"><div class=\"mooncode-chat-surface\"><textarea>Keep this draft</textarea></div><aside class=\"code-workbench-work\" id=\"code-workbench-panel\"></aside></div></section></main>";
    const _p$4 = "http://localhost/";
    const v_dom = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$3, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "url", _1: _p$4 }], 1))]);
    const v_window = _M0FP36vectie14moondesk_2dweb6bridge3get(v_dom, "window");
    const v_doc = _M0FP36vectie14moondesk_2dweb6bridge3get(v_window, "document");
    const v_width = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(1280);
    const v_frame = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge11null__value);
    const v_writes = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const v_disconnected = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
    const _p$5 = "main";
    const v_shell = _M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "querySelector", [_p$5]);
    const _p$6 = "section";
    const v_surface = _M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "querySelector", [_p$6]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _p$7 = "innerWidth";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "defineProperty", [v_window, _p$7, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "value", _1: 1280 }], 1))]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _p$8 = "clientWidth";
    const _p$9 = () => v_width.val;
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "defineProperty", [v_shell, _p$8, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "get", _1: _p$9 }], 1))]);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _p$10 = "clientWidth";
    const _p$11 = () => {
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_width.val);
      let _tmp$6;
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_shell, "dataset"), "navigation");
      const _p$12 = "open";
      const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$7, _p$12);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$13)) {
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("parseFloat");
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_shell, "style");
        const _p$14 = "--code-navigation-width";
        _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "getPropertyValue", [_p$14])]), () => 240);
      } else {
        _tmp$6 = 0;
      }
      const _p$14 = _tmp$5 - _M0FP36vectie14moondesk_2dweb6bridge6number(_tmp$6);
      return _p$14;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "defineProperty", [v_surface, _p$10, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "get", _1: _p$11 }], 1))]);
    const _p$12 = ".mooncode-rail";
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "querySelector", [_p$12]);
    const _p$13 = () => {
      const _tmp$6 = { _0: "top", _1: 44 };
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("parseFloat");
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_shell, "style");
      const _p$14 = "--code-navigation-width";
      return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, { _0: "right", _1: _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "getPropertyValue", [_p$14])]), () => 240) }, { _0: "height", _1: 676 }], 3));
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$5, "getBoundingClientRect", _p$13);
    const _p$14 = ".mooncode-chat-surface";
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "querySelector", [_p$14]);
    const _p$15 = () => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "top", _1: 85 }, { _0: "right", _1: 750 }, { _0: "height", _1: 635 }], 3));
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$6, "getBoundingClientRect", _p$15);
    const _p$16 = (v_callback) => {
      v_frame.val = v_callback;
      v_frame.val;
      return 1;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_window, "requestAnimationFrame", _p$16);
    const _p$17 = () => {
      v_frame.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      v_frame.val;
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_window, "cancelAnimationFrame", _p$17);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_window, "ResizeObserver", _M0FP36vectie14moondesk_2dweb6bridge7factory((_discard_) => {
      const instance_1611 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "create", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "prototype")]);
      const _p$18 = () => _M0FP36vectie14moondesk_2dweb6bridge7missing;
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1611, "observe", _p$18);
      const _p$19 = () => {
        v_disconnected.val = true;
        v_disconnected.val;
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1611, "disconnect", _p$19);
      return instance_1611;
    }, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__));
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_window, "HTMLElement"), "prototype");
    const _p$18 = () => _M0FP36vectie14moondesk_2dweb6bridge7missing;
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$7, "setPointerCapture", _p$18);
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "createWorkbenchResizing");
    const _p$19 = () => {
      const prior = v_writes.val;
      v_writes.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_writes.val, 1);
      v_writes.val;
      return prior;
    };
    const v_controller = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [v_surface, _p$19]);
    const _p$20 = (v_kind) => {
      const _p$21 = `[data-column-resize=\"${_M0FP36vectie14moondesk_2dweb6bridge4text(v_kind)}\"]`;
      return _M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "querySelector", [_p$21]);
    };
    const v_handle = _p$20;
    const _p$21 = (v_target, v_type, v_x) => {
      const v_event = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge3get(v_window, "Event"), [v_type, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }, { _0: "cancelable", _1: true }], 2))]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [v_event, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "pointerId", _1: 1 }, { _0: "button", _1: 0 }, { _0: "clientX", _1: v_x }], 3))]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_target, "dispatchEvent", [v_event]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_pointer = _p$21;
    const _p$22 = (v_target, v_value, arg_2) => {
      const v_shift_key = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_2, () => false);
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_window, "KeyboardEvent");
      const _p$23 = "keydown";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(v_target, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$9, [_p$23, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "key", _1: v_value }, { _0: "shiftKey", _1: v_shift_key }, { _0: "bubbles", _1: true }, { _0: "cancelable", _1: true }], 4))])]);
    };
    v_key.val = _p$22;
    const object_2282 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_2282, "dom", v_dom);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_2282, "doc", v_doc);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_2282, "window", v_window);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_2282, "shell", v_shell);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_2282, "surface", v_surface);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_2282, "controller", v_controller);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_2282, "handle", v_handle);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_2282, "pointer", v_pointer);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_2282, "key", v_key.val);
    const _p$23 = () => {
      const v_callback = v_frame.val;
      v_frame.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      v_frame.val;
      _M0FP36vectie14moondesk_2dweb6bridge10invoke__if(v_callback, []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_2282, "flush", _p$23);
    const _p$24 = (v_value) => {
      v_width.val = v_value;
      v_width.val;
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller, "refresh", []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_2282, "resize", _p$24);
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _p$25 = "writes";
    const _p$26 = () => v_writes.val;
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "defineProperty", [object_2282, _p$25, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "get", _1: _p$26 }, { _0: "configurable", _1: true }, { _0: "enumerable", _1: true }], 3))]);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _p$27 = "disconnected";
    const _p$28 = () => v_disconnected.val;
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "defineProperty", [object_2282, _p$27, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "get", _1: _p$28 }, { _0: "configurable", _1: true }, { _0: "enumerable", _1: true }], 3))]);
    return object_2282;
  };
  v_fixture.val = _p$2;
  const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$3 = "column bounds leave both working panels readable and adapt to available space";
  const _p$4 = () => {
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "columnSizes"), [1280]), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "navigation", _1: 240 }, { _0: "navMax", _1: 420 }], 2))]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "columnSizes"), [1100, 999]), "navigation"), 420]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "columnSizes"), [700, 999]), "navigation"), 180]);
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([800, 900, 1040, 1400]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$2) {
        const item_2848 = _bind$3[_];
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([0.01, 0.49, 0.99]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$3 = 0;
        while (true) {
          const _$2 = _tmp$3;
          if (_$2 < _bind$5) {
            const item_2898 = _bind$6[_$2];
            const v_chat = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "chatColumn"), [item_2848, item_2898]);
            const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
            const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_chat, 360, ">=");
            _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "ok", [_p$5]);
            const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
            const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge6number(item_2848) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_chat);
            const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_p$6, 360, ">=");
            _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "ok", [_p$7]);
            _tmp$3 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_p$3, _p$4]);
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$5 = "dragging coalesces frames, persists only on release, and preserves the draft";
  const _p$6 = () => {
    const v_h = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_fixture.val, []);
    const outcome = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "doc");
      const _p$7 = "textarea";
      const v_input = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "querySelector", [_p$7]);
      const _p$8 = "navigation";
      const v_navigation = _M0FP36vectie14moondesk_2dweb6bridge4call(v_h, "handle", [_p$8]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_input, "setSelectionRange", [2, 6]);
      const _p$9 = "pointerdown";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_h, "pointer", [v_navigation, _p$9, 240]);
      const _p$10 = "pointermove";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_h, "pointer", [v_navigation, _p$10, 270]);
      const _p$11 = "pointermove";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_h, "pointer", [v_navigation, _p$11, 300]);
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "shell"), "style");
      const _p$12 = "--code-navigation-width";
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "getPropertyValue", [_p$12]);
      const _p$13 = "240px";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "equal", [_tmp$6, _p$13]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_h, "flush", []);
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "shell"), "style");
      const _p$14 = "--code-navigation-width";
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "getPropertyValue", [_p$14]);
      const _p$15 = "300px";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "equal", [_tmp$9, _p$15]);
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "localStorage");
      const _p$16 = "moondesk.code-columns";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "equal", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "getItem", [_p$16]), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
      const _p$17 = "pointerup";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_h, "pointer", [v_navigation, _p$17, 300]);
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
      const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "localStorage");
      const _p$18 = "moondesk.code-columns";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "parse", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "getItem", [_p$18])]), "navigation"), 300]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_navigation, "click", []);
      const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "doc");
      const _p$19 = "details";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "querySelector", [_p$19]), "open"), false]);
      const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_input, "value");
      const _p$20 = "Keep this draft";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "equal", [_tmp$18, _p$20]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_input, "selectionStart"), 2]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_input, "selectionEnd"), 6]);
      const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "doc"), "body"), "classList");
      const _p$21 = "is-resizing-workspace";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$19, "equal", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$20, "contains", [_p$21]), false]);
      return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
    });
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "controller"), "dispose", []);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dom"), "window"), "close", []);
    if (outcome.$tag === 1) {
    } else {
      const _Err = outcome;
      const _cause = _Err._0;
      _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$5, _p$6]);
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$7 = "split resizing supports keyboard bounds, click-only alternatives, reset and reload";
  const _p$8 = () => {
    const v_h = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_fixture.val, []);
    const outcome = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
      const _p$9 = "chat";
      const v_chat = _M0FP36vectie14moondesk_2dweb6bridge4call(v_h, "handle", [_p$9]);
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Number");
      const _p$10 = "aria-valuenow";
      const v_initial = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_M0FP36vectie14moondesk_2dweb6bridge4call(v_chat, "getAttribute", [_p$10])]);
      const _p$11 = "ArrowRight";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_h, "key", [v_chat, _p$11]);
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("Number");
      const _p$12 = "aria-valuenow";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_M0FP36vectie14moondesk_2dweb6bridge4call(v_chat, "getAttribute", [_p$12])]), _M0FP36vectie14moondesk_2dweb6bridge3add(v_initial, 16)]);
      const _p$13 = "Home";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_h, "key", [v_chat, _p$13]);
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$14 = "aria-valuenow";
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_chat, "getAttribute", [_p$14]);
      const _p$15 = "360";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "equal", [_tmp$8, _p$15]);
      const _p$16 = "End";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_h, "key", [v_chat, _p$16]);
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$17 = "aria-valuenow";
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_chat, "getAttribute", [_p$17]);
      const _p$18 = "680";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "equal", [_tmp$10, _p$18]);
      const _p$19 = "pointerdown";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_h, "pointer", [v_chat, _p$19, 680]);
      const _p$20 = "pointermove";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_h, "pointer", [v_chat, _p$20, 600]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_h, "flush", []);
      const _p$21 = "pointerup";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_h, "pointer", [v_chat, _p$21, 600]);
      const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$22 = "aria-valuenow";
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_chat, "getAttribute", [_p$22]);
      const _p$23 = "600";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "equal", [_tmp$12, _p$23]);
      const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
      const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "localStorage");
      const _p$24 = "moondesk.code-columns";
      const v_stored = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "parse", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "getItem", [_p$24])]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "chatColumn"), [1040, _M0FP36vectie14moondesk_2dweb6bridge3get(v_stored, "fraction")]), 600]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_chat, "click", []);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_chat, "click", []);
      const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "doc");
      const _p$25 = "details";
      const v_menu = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "querySelectorAll", [_p$25]), _M0FP36vectie14moondesk_2dweb6bridge4text(1));
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_menu, "open"), true]);
      const _p$26 = "button";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(v_menu, "querySelector", [_p$26]), "click", []);
      const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$27 = "aria-valuenow";
      const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_chat, "getAttribute", [_p$27]);
      const _p$28 = "568";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "equal", [_tmp$17, _p$28]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_menu, "open"), false]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_chat, "click", []);
      const _p$29 = "button";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_menu, "querySelectorAll", [_p$29]), _M0FP36vectie14moondesk_2dweb6bridge4text(2)), "click", []);
      const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$30 = "aria-valuenow";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$18, "equal", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_chat, "getAttribute", [_p$30]), _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "chatColumn"), [1040])])]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "controller"), "dispose", []);
      const v_reloaded = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "createWorkbenchResizing"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "surface")]);
      const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$31 = "chat";
      const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_h, "handle", [_p$31]);
      const _p$32 = "aria-valuenow";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$19, "equal", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$20, "getAttribute", [_p$32]), _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "chatColumn"), [1040])])]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_reloaded, "dispose", []);
      return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
    });
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dom"), "window"), "close", []);
    if (outcome.$tag === 1) {
    } else {
      const _Err = outcome;
      const _cause = _Err._0;
      _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$7, _p$8]);
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$9 = "narrow containers switch panes, reopening space restores split, and cancelled drags roll back";
  const _p$10 = () => {
    const v_h = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_fixture.val, []);
    const outcome = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "surface"), "dataset"), "columnLayout");
      const _p$11 = "split";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "equal", [_tmp$6, _p$11]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_h, "resize", [1000]);
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "surface"), "dataset"), "columnLayout");
      const _p$12 = "single";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "equal", [_tmp$8, _p$12]);
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "shell"), "dataset");
      const _p$13 = "closed";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$9, "navigation", _p$13);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "controller"), "refresh", []);
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "surface"), "dataset"), "columnLayout");
      const _p$14 = "split";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "equal", [_tmp$11, _p$14]);
      const _p$15 = "chat";
      const v_chat = _M0FP36vectie14moondesk_2dweb6bridge4call(v_h, "handle", [_p$15]);
      const _p$16 = "aria-valuenow";
      const v_initial = _M0FP36vectie14moondesk_2dweb6bridge4call(v_chat, "getAttribute", [_p$16]);
      const _p$17 = "pointerdown";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_h, "pointer", [v_chat, _p$17, 500]);
      const _p$18 = "pointermove";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_h, "pointer", [v_chat, _p$18, 400]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_h, "flush", []);
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$19 = "aria-valuenow";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "notEqual", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_chat, "getAttribute", [_p$19]), v_initial]);
      const _p$20 = "Escape";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_h, "key", [v_chat, _p$20]);
      const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$21 = "aria-valuenow";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "equal", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_chat, "getAttribute", [_p$21]), v_initial]);
      const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "localStorage");
      const _p$22 = "moondesk.code-columns";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "equal", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "getItem", [_p$22]), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_chat, "parentNode"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "doc"), "body")]);
      const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "shell");
      const _p$23 = "[role=\"separator\"]";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "querySelectorAll", [_p$23]), "length"), 0]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "controller"), "dispose", []);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "disconnected"), true]);
      const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "doc");
      const _p$24 = ".workspace-column-resizer, .code-column-resize-menu";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$18, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$19, "querySelectorAll", [_p$24]), "length"), 0]);
      return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
    });
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dom"), "window"), "close", []);
    if (outcome.$tag === 1) {
    } else {
      const _Err = outcome;
      const _cause = _Err._0;
      _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$9, _p$10]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moondesk_2dweb34code__workbench__resize__test__mjs10initialize({"test": deskImport0["default"], "assert": deskImport1["default"], "JSDOM": deskImport2["JSDOM"], "chatColumn": deskImport3["chatColumn"], "columnSizes": deskImport3["columnSizes"], "createWorkbenchResizing": deskImport3["createWorkbenchResizing"]});
