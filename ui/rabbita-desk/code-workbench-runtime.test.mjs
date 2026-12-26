// Generated from ui/desk-web/code_workbench_runtime_test_mjs/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "./test-realms.mjs"
import * as deskImport1 from "node:test"
import * as deskImport2 from "node:assert/strict"
import * as deskImport3 from "node:fs"
import * as deskImport4 from "jsdom"
import * as deskImport5 from "./workspace-frame.js"
import * as deskImport6 from "./code-workbench-runtime.js"
function _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1) {
  this.buf = param0;
  this.len = param1;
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
function _M0MPC15array5Array20unsafe__make__uninitGRP319moonbit_2dcommunity7rabbita2js5ValueE(len) {
  return new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(new Array(len), len);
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
function _M0FP36vectie14moondesk_2dweb35code__workbench__runtime__test__mjs10initialize(bindings) {
  const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$2 = "prompt grows, shrinks after clearing, and reflows only when its draft or width changes";
  const _p$3 = () => {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "JSDOM");
    const _p$4 = "<div class=\"mooncode-chat-surface\"><textarea></textarea></div>";
    const v_dom = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$4]);
    const outcome = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_dom, "window"), "document");
      const _p$5 = "textarea";
      const v_input = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "querySelector", [_p$5]);
      const v_reads = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
      const v_width = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(720);
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
      const _p$6 = "clientWidth";
      const _p$7 = () => v_width.val;
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "defineProperty", [v_input, _p$6, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "get", _1: _p$7 }], 1))]);
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
      const _p$8 = "scrollHeight";
      const _p$9 = () => {
        v_reads.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_reads.val, 1);
        v_reads.val;
        return _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_input, "value")) ? 81 : 40;
      };
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "defineProperty", [v_input, _p$8, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "get", _1: _p$9 }], 1))]);
      const _p$10 = "First line\nSecond line\nThird line";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_input, "value", _p$10);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_input, "setSelectionRange", [9, 12]);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resizePrompt"), [v_input]);
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_input, "style"), "height");
      const _p$11 = "81px";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "equal", [_tmp$7, _p$11]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_input, "selectionStart"), 9]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_input, "selectionEnd"), 12]);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resizePrompt"), [v_input]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [v_reads.val, 1]);
      v_width.val = 340;
      v_width.val;
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resizePrompt"), [v_input]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [v_reads.val, 2]);
      const _p$12 = "";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_input, "value", _p$12);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resizePrompt"), [v_input]);
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_input, "style"), "height");
      const _p$13 = "40px";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "equal", [_tmp$9, _p$13]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [v_reads.val, 3]);
      const surface = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_input, "parentElement"), "style");
      const _p$14 = "--code-composer-height";
      const _p$15 = "117";
      _M0FP36vectie14moondesk_2dweb6bridge4call(surface, "setProperty", [_p$14, _p$15]);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resizePrompt"), [v_input]);
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_input, "style"), "height");
      const _p$16 = "117px";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "equal", [_tmp$11, _p$16]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [v_reads.val, 3]);
      const _p$17 = "--code-composer-height";
      _M0FP36vectie14moondesk_2dweb6bridge4call(surface, "removeProperty", [_p$17]);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resizePrompt"), [v_input]);
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_input, "style"), "height");
      const _p$18 = "40px";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "equal", [_tmp$13, _p$18]);
      return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
    });
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_dom, "window"), "close", []);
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
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_p$2, _p$3]);
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$4 = "new workspaces start with chat while explicitly opened tools are remembered";
  const _p$5 = () => {
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "initialWorkbenchLayout"), []);
    const _p$6 = "source";
    const _tmp$5 = { _0: "view", _1: _p$6 };
    const _p$7 = "chat";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "deepEqual", [_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, { _0: "focus", _1: _p$7 }], 2))]);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "initialWorkbenchLayout");
    const _p$8 = "terminal";
    const _tmp$8 = { _0: "view", _1: _p$8 };
    const _p$9 = "split";
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, { _0: "focus", _1: _p$9 }], 2))]);
    const _p$10 = "terminal";
    const _tmp$10 = { _0: "view", _1: _p$10 };
    const _p$11 = "split";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "deepEqual", [_tmp$9, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, { _0: "focus", _1: _p$11 }], 2))]);
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "initialWorkbenchLayout");
    const _p$12 = "stale-pane";
    const _tmp$13 = { _0: "view", _1: _p$12 };
    const _p$13 = "invalid";
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, { _0: "focus", _1: _p$13 }], 2))]);
    const _p$14 = "source";
    const _tmp$15 = { _0: "view", _1: _p$14 };
    const _p$15 = "chat";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "deepEqual", [_tmp$14, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$15, { _0: "focus", _1: _p$15 }], 2))]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$4, _p$5]);
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$6 = "cross-view context opens Code using its identity in a localized shell";
  const _p$7 = () => {
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "JSDOM");
    const _p$8 = "<button data-testid=\"mode-code\" title=\"打开代码\">代码</button>";
    const _p$9 = "outside-only";
    const _tmp$5 = { _0: "runScripts", _1: _p$9 };
    const _tmp$6 = { _0: "pretendToBeVisual", _1: true };
    const _p$10 = "http://localhost/";
    const v_dom = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$8, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, { _0: "url", _1: _p$10 }], 3))]);
    const outcome = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
      const v_opened = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_dom, "window"), "document");
      const _p$11 = "button";
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "querySelector", [_p$11]);
      const _p$12 = () => {
        const prior = v_opened.val;
        v_opened.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_opened.val, 1);
        v_opened.val;
        return prior;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$8, "onclick", _p$12);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_dom, "window"), "requestWorkspaceFrame", _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "requestWorkspaceFrame"));
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "instantiate");
      const _p$13 = "./code-workbench-runtime.js";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$13, _M0FP36vectie14moondesk_2dweb6bridge3get(v_dom, "window")]);
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_dom, "window");
      const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_dom, "window"), "CustomEvent");
      const _p$14 = "moondesk:add-context";
      const _p$15 = "code";
      const _tmp$12 = { _0: "kind", _1: _p$15 };
      const _p$16 = "Skills";
      const _tmp$13 = { _0: "label", _1: _p$16 };
      const _p$17 = "Skills";
      const _tmp$14 = { _0: "path", _1: _p$17 };
      const _p$18 = "Keep this exact content";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$11, [_p$14, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "detail", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$12, _tmp$13, _tmp$14, { _0: "text", _1: _p$18 }], 4)) }], 1))])]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [v_opened.val, 1]);
      return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
    });
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_dom, "window"), "close", []);
    if (outcome.$tag === 1) {
    } else {
      const _Err = outcome;
      const _cause = _Err._0;
      _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$6, _p$7]);
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$8 = "context is attached once with an inspectable source and exact selected text";
  const _p$9 = () => {
    const _p$10 = "code";
    const _tmp$5 = { _0: "kind", _1: _p$10 };
    const _p$11 = "main.mbt:8";
    const _tmp$6 = { _0: "label", _1: _p$11 };
    const _p$12 = "main.mbt";
    const _tmp$7 = { _0: "path", _1: _p$12 };
    const _tmp$8 = { _0: "line", _1: 8 };
    const _p$13 = "fn main {\n  println(\"hello\")\n}";
    const v_input = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, _tmp$7, _tmp$8, { _0: "text", _1: _p$13 }], 5));
    const v_contexts = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "addContextToList"), [_M0FP36vectie14moondesk_2dweb6bridge4list([]), v_input]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "addContextToList"), [v_contexts, v_input]), "length"), 1]);
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "composeCodeContext");
    const _p$14 = "Explain the error";
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_p$14, v_contexts]);
    const _p$15 = "Explain the error\n\nAttached context\n### main.mbt:8\nSource: main.mbt:8\nfn main {\n  println(\"hello\")\n}";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "equal", [_tmp$11, _p$15]);
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "composeCodeContext");
    const _p$16 = "Plain prompt";
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [_p$16, _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
    const _p$17 = "Plain prompt";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "equal", [_tmp$14, _p$17]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$8, _p$9]);
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$10 = "context identities do not mix books, chats or separator-containing names";
  const _p$11 = () => {
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "contextKey");
    const _p$12 = "book:a";
    const _p$13 = "b";
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$12, _p$13]);
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "contextKey");
    const _p$14 = "book";
    const _p$15 = "a:b";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "notEqual", [_tmp$8, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$14, _p$15])]);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "contextKey");
    const _p$16 = "book";
    const _p$17 = "first";
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_p$16, _p$17]);
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "contextKey");
    const _p$18 = "book";
    const _p$19 = "second";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "notEqual", [_tmp$12, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [_p$18, _p$19])]);
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "normalizeCodeContext");
    const _p$20 = "   ";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$15, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "text", _1: _p$20 }], 1))]), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "normalizeCodeContext"), [_M0FP36vectie14moondesk_2dweb6bridge11null__value]), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "normalizeCodeContext");
    const _p$21 = "terminal";
    const _tmp$17 = { _0: "kind", _1: _p$21 };
    const _p$22 = "\u001b[31merror\n";
    const _tmp$18 = { _0: "text", _1: _p$22 };
    const _p$23 = "Build output";
    const v_terminal = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$16, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$17, _tmp$18, { _0: "label", _1: _p$23 }], 3))]);
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_terminal, "text");
    const _p$24 = "\u001b[31merror\n";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$19, "equal", [_tmp$20, _p$24]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_terminal, "line"), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_p$10, _p$11]);
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$12 = "keyboard tabs wrap, skip unavailable tabs, and keep browser/editor shortcuts";
  const _p$13 = () => {
    const v_focused = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const v_activated = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const _p$14 = "files";
    const _p$15 = "changes";
    const _p$16 = "preview";
    const _p$17 = "terminal";
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$14, _p$15, _p$16, _p$17]);
    const _p$18 = (v_name) => {
      const _tmp$8 = { _0: "name", _1: v_name };
      const _p$19 = "changes";
      const _p$20 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_name, _p$19);
      const _tmp$9 = { _0: "disabled", _1: _p$20 };
      const _p$21 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_focused, "push", [v_name]);
      const _tmp$10 = { _0: "focus", _1: _p$21 };
      const _p$22 = () => _M0FP36vectie14moondesk_2dweb6bridge7missing;
      return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, _tmp$9, _tmp$10, { _0: "scrollIntoView", _1: _p$22 }], 4));
    };
    const v_tabs = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "map", [_p$18]);
    const v_prevented = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _p$19 = (v_key, v_index, arg_2) => {
      const v_modifiers = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_2, () => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "navigateTabList");
      const object_4047 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_4047, "key", v_key);
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_4047, "target", _M0FP36vectie14moondesk_2dweb6bridge3get(v_tabs, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index)));
      const _p$20 = () => {
        const prior = v_prevented.val;
        v_prevented.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_prevented.val, 1);
        v_prevented.val;
        return prior;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_4047, "preventDefault", _p$20);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_4047, v_modifiers]);
      const _p$21 = (v_tab) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_activated, "push", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_tab, "name")]);
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [object_4047, v_tabs, _p$21]);
    };
    const v_press = _p$19;
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$20 = "ArrowRight";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_press, [_p$20, 0]), true]);
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$21 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_activated, "at", [_p$21]);
    const _p$22 = "preview";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "equal", [_tmp$10, _p$22]);
    const _p$23 = "ArrowRight";
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_press, [_p$23, 3]);
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$24 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_activated, "at", [_p$24]);
    const _p$25 = "files";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "equal", [_tmp$12, _p$25]);
    const _p$26 = "ArrowLeft";
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_press, [_p$26, 0]);
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$27 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_activated, "at", [_p$27]);
    const _p$28 = "terminal";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "equal", [_tmp$14, _p$28]);
    const _p$29 = "Home";
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_press, [_p$29, 3]);
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$30 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_activated, "at", [_p$30]);
    const _p$31 = "files";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "equal", [_tmp$16, _p$31]);
    const _p$32 = "End";
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_press, [_p$32, 0]);
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$33 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_activated, "at", [_p$33]);
    const _p$34 = "terminal";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "equal", [_tmp$18, _p$34]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [v_focused, v_activated]);
    const _p$35 = "Tab";
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$35, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))]);
    const _p$36 = "ArrowDown";
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$36, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))]);
    const _p$37 = "ArrowLeft";
    const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$37, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "altKey", _1: true }], 1))]);
    const _p$38 = "Home";
    const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$38, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "ctrlKey", _1: true }], 1))]);
    const _p$39 = "ArrowRight";
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$19, _tmp$20, _tmp$21, _tmp$22, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$39, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "isComposing", _1: true }], 1))])]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$23 = 0;
    while (true) {
      const _ = _tmp$23;
      if (_ < _bind$2) {
        const item_4562 = _bind$3[_];
        const v_key = _M0FP36vectie14moondesk_2dweb6bridge3get(item_4562, "0");
        const v_modifiers = _M0FP36vectie14moondesk_2dweb6bridge3get(item_4562, "1");
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_press, [v_key, 0, v_modifiers]), false]);
        _tmp$23 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$40 = "ArrowRight";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$24, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_press, [_p$40, 1]), false]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [v_prevented.val, 5]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$12, _p$13]);
  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$14 = "file entry uses an empty chat column for the file, retaining conversations and manual splits";
  const _p$15 = () => {
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "fileEntryLayout");
    const _p$16 = "main.tex";
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$16]), "focus");
    const _p$17 = "file";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "equal", [_tmp$10, _p$17]);
    const _p$18 = "a";
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "session", _1: _p$18 }], 1));
    const _p$19 = "unsent";
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "draft", _1: _p$19 }], 1));
    const _p$20 = "split";
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$11, _tmp$12, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "stored", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "focus", _1: _p$20 }], 1)) }], 1))]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$13 = 0;
    while (true) {
      const _ = _tmp$13;
      if (_ < _bind$2) {
        const item_5032 = _bind$3[_];
        const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "fileEntryLayout");
        const _p$21 = "main.tex";
        const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$15, [_p$21, item_5032]), "focus");
        const _p$22 = "split";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "equal", [_tmp$16, _p$22]);
        _tmp$13 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "fileEntryLayout");
    const _p$21 = "";
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$15, [_p$21]), "focus");
    const _p$22 = "chat";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "equal", [_tmp$16, _p$22]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$14, _p$15]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moondesk_2dweb35code__workbench__runtime__test__mjs10initialize({"instantiate": deskImport0["instantiate"], "test": deskImport1["default"], "assert": deskImport2["default"], "readFileSync": deskImport3["readFileSync"], "JSDOM": deskImport4["JSDOM"], "requestWorkspaceFrame": deskImport5["requestWorkspaceFrame"], "fileEntryLayout": deskImport6["fileEntryLayout"], "contextKey": deskImport6["contextKey"], "normalizeCodeContext": deskImport6["normalizeCodeContext"], "composeCodeContext": deskImport6["composeCodeContext"], "addContextToList": deskImport6["addContextToList"], "navigateTabList": deskImport6["navigateTabList"], "initialWorkbenchLayout": deskImport6["initialWorkbenchLayout"], "resizePrompt": deskImport6["resizePrompt"]});
