// Generated from ui/desk-web/workspace_columns_runtime_js/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "./column-resize-control.js"
import * as deskImport1 from "./code-workbench-resize.js"
import * as deskImport2 from "./code-workbench-runtime.js"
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
function _M0FP36vectie14moondesk_2dweb20workspace__observers14in__transcript(target) {
  const element = _M0FP36vectie14moondesk_2dweb6bridge7present(_M0FP36vectie14moondesk_2dweb6bridge3get(target, "closest")) ? target : _M0FP36vectie14moondesk_2dweb6bridge3get(target, "parentElement");
  const _p$2 = ".mooncode-transcript-list";
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge10method__if(element, "closest", [_p$2]));
}
function _M0FP36vectie14moondesk_2dweb20workspace__observers16transcript__only(records) {
  const size = _M0FP36vectie14moondesk_2dweb6bridge3get(records, "length");
  if (!_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(size)) {
    return false;
  }
  const count = size;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < count) {
      if (!_M0FP36vectie14moondesk_2dweb20workspace__observers14in__transcript(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(records, i), "target"))) {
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
function _M0FP36vectie14moondesk_2dweb31workspace__columns__runtime__js10initialize(bindings) {
  const v_column_destinations = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_create_destination_column = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_create_composer_row = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_install_workspace_columns = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = (v_target, v_spec) => {
    const v_pane = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_row = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_value = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_control = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_refresh = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _p$3 = () => {
      const v_variable = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "isConnected"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$4)) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _p$5 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_value.val, []))}px`;
      const v_pixels = _p$5;
      v_variable.val = _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_row.val, [])) ? _M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "rowVariable") : _M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "variable");
      const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "style"), "getPropertyValue", [v_variable.val]), v_pixels);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$6)) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "style"), "setProperty", [v_variable.val, v_pixels]);
      }
      const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "dataset"), "resizablePane"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "id"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
        _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "dataset"), "resizablePane", _M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "id"));
      }
      _M0FP36vectie14moondesk_2dweb6bridge10method__if(v_control.val, "refresh", []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    v_refresh.val = _p$3;
    const v_doc = _M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "ownerDocument");
    const v_win = _M0FP36vectie14moondesk_2dweb6bridge3get(v_doc, "defaultView");
    v_pane.val = _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "pane")) ? _M0FP36vectie14moondesk_2dweb6bridge4call(v_target, "querySelector", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "pane")]) : v_target;
    const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_pane.val);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$4)) {
      return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    }
    const _p$5 = `moondesk.columns.${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "id"))}`;
    const v_key = _p$5;
    const v_preferred = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "initial"));
    const v_row_preferred = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "rowInitial"));
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
      const v_saved = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_win, "localStorage"), "getItem", [v_key])]);
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_win, "localStorage");
      const _p$6 = ".row";
      const v_row$2 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "parse", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "getItem", [_M0FP36vectie14moondesk_2dweb6bridge3add(v_key, _p$6)])]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), "isFinite", [v_saved]))) {
        v_preferred.val = v_saved;
        v_preferred.val;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), "isFinite", [v_row$2]))) {
        v_row_preferred.val = v_row$2;
        v_row_preferred.val;
      }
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
    const _p$6 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "rowVariable"), () => {
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_win, "innerWidth"), 760, "<=");
      return _p$7;
    })]);
    v_row.val = _p$6;
    const _p$7 = () => _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_row.val, [])) ? _M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "clientHeight") : _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "right")) ? _M0FP36vectie14moondesk_2dweb6bridge3get(v_win, "innerWidth") : _M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "clientWidth");
    const v_total = _p$7;
    const _p$8 = () => {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_row.val, []))) {
        const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "rowMin");
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "rowMin");
        const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_total, [])) - _M0FP36vectie14moondesk_2dweb6bridge6number(240);
        return _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "max", [_tmp$3, _p$9])]);
      } else {
        const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "min");
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "min");
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "max");
        const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_total, [])) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "ratio")) ? 360 : 320);
        return _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "max", [_tmp$3, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "min", [_tmp$5, _p$9])])]);
      }
    };
    const v_bounds = _p$8;
    const _p$9 = () => {
      const group_2151 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_bounds, []);
      const v_min = _M0FP36vectie14moondesk_2dweb6bridge3get(group_2151, "0");
      const v_max = _M0FP36vectie14moondesk_2dweb6bridge3get(group_2151, "1");
      const v_size = _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_row.val, [])) ? v_row_preferred.val : v_preferred.val;
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
      let _tmp$4;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "ratio"))) {
        const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_size) * _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_total, []));
        _tmp$4 = _p$10;
      } else {
        _tmp$4 = v_size;
      }
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "round", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "max", [v_min, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "min", [v_max, _tmp$4])])]);
    };
    v_value.val = _p$9;
    v_control.val = _M0FP36vectie14moondesk_2dweb6bridge7missing;
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "createColumnResizeControl");
    const _tmp$2 = { _0: "id", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "id") };
    const _tmp$3 = { _0: "label", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "label") };
    const _p$10 = `workspace-pane-${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "id"))}`;
    const _tmp$4 = { _0: "controls", _1: _p$10 };
    let _tmp$5;
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "right"))) {
      const _p$11 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
      _tmp$5 = _p$11;
    } else {
      _tmp$5 = 1;
    }
    const _tmp$6 = { _0: "direction", _1: _tmp$5 };
    const _tmp$7 = { _0: "layer", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "layer") };
    const _p$11 = () => {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_row.val, []))) {
        const _p$12 = "horizontal";
        return _p$12;
      } else {
        const _p$12 = "vertical";
        return _p$12;
      }
    };
    const _tmp$8 = { _0: "orientation", _1: _p$11 };
    const _tmp$9 = { _0: "rowLabel", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "rowLabel") };
    const _tmp$10 = { _0: "bounds", _1: v_bounds };
    const _tmp$11 = { _0: "value", _1: v_value.val };
    const _p$12 = (v_pixels) => {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_row.val, []))) {
        let _tmp$12;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "ratio"))) {
          const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_pixels) / _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_total, []));
          _tmp$12 = _p$13;
        } else {
          _tmp$12 = v_pixels;
        }
        v_row_preferred.val = _tmp$12;
        v_row_preferred.val;
      } else {
        let _tmp$12;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "ratio"))) {
          const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_pixels) / _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_total, []));
          _tmp$12 = _p$13;
        } else {
          _tmp$12 = v_pixels;
        }
        v_preferred.val = _tmp$12;
        v_preferred.val;
      }
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_refresh.val, []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$12 = { _0: "change", _1: _p$12 };
    const _p$13 = () => {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_row.val, []))) {
        v_row_preferred.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "rowInitial");
        v_row_preferred.val;
      } else {
        v_preferred.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "initial");
        v_preferred.val;
      }
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_refresh.val, []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$13 = { _0: "reset", _1: _p$13 };
    const _p$14 = () => {
      const _bind$2 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_win, "localStorage");
        let _tmp$15;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_row.val, []))) {
          const _p$15 = ".row";
          _tmp$15 = _p$15;
        } else {
          const _p$15 = "";
          _tmp$15 = _p$15;
        }
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "setItem", [_M0FP36vectie14moondesk_2dweb6bridge3add(v_key, _tmp$15), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_row.val, [])) ? v_row_preferred.val : v_preferred.val])]);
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
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$14 = { _0: "persist", _1: _p$14 };
    const _p$15 = () => {
      const v_rect = _M0FP36vectie14moondesk_2dweb6bridge4call(v_pane.val, "getBoundingClientRect", []);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_row.val, []), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "width")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "height")))) {
        return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "left", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "left") }, { _0: "y", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "bottom") }, { _0: "width", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "width") }], 3));
      }
      const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_win, "innerWidth"), 760, ">");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$16, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "width")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "height")))) {
        const _tmp$15 = { _0: "x", _1: _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "right")) ? _M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "left") : _M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "right") };
        const _tmp$16 = { _0: "top", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "max", [0, _M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "top")]) };
        const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "min", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_win, "innerHeight"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "bottom")])) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "max", [0, _M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "top")]));
        return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$15, _tmp$16, { _0: "height", _1: _p$17 }], 3));
      } else {
        return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      }
    };
    v_control.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [v_doc, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, _tmp$14, { _0: "rect", _1: _p$15 }], 13))]);
    v_control.val;
    const v_previous_id = _M0FP36vectie14moondesk_2dweb6bridge3get(v_pane.val, "id");
    const _tmp$15 = v_pane.val;
    const _p$16 = `workspace-pane-${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "id"))}`;
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$15, "id", _p$16);
    const v_observer = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge3get(v_win, "ResizeObserver"), [v_refresh.val]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_observer, "observe", [v_target]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_refresh.val, []);
    const _tmp$16 = { _0: "refresh", _1: v_refresh.val };
    const _p$17 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_observer, "disconnect", []);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_control.val, "dispose", []);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "style"), "removeProperty", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "variable")]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "rowVariable"))) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "style"), "removeProperty", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_spec, "rowVariable")]);
      }
      const _p$18 = "data-resizable-pane";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_target, "removeAttribute", [_p$18]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_previous_id)) {
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_pane.val, "id", v_previous_id);
      } else {
        const _tmp$17 = v_pane.val;
        const _p$19 = "id";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "removeAttribute", [_p$19]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$16, { _0: "dispose", _1: _p$17 }], 2));
  };
  v_create_destination_column.val = _p$2;
  const _p$3 = (v_target) => {
    const v_input = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_preferred = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_control = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_bounds = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_refresh = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _p$4 = () => {
      const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_preferred.val, _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
        const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "style");
        const _p$6 = "--code-composer-height";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "removeProperty", [_p$6]);
        const _p$7 = "data-resizable-composer";
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_target, "removeAttribute", [_p$7]);
      } else {
        const group_5256 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_bounds.val, []);
        const v_min = _M0FP36vectie14moondesk_2dweb6bridge3get(group_5256, "0");
        const v_max = _M0FP36vectie14moondesk_2dweb6bridge3get(group_5256, "1");
        const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "style");
        const _p$6 = "--code-composer-height";
        const _p$7 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "max", [v_min, _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "min", [v_max, v_preferred.val])]))}`;
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "setProperty", [_p$6, _p$7]);
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "dataset");
        const _p$8 = "true";
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "resizableComposer", _p$8);
      }
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resizePrompt"), [v_input.val]);
      _M0FP36vectie14moondesk_2dweb6bridge10method__if(v_control.val, "refresh", []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    v_refresh.val = _p$4;
    const v_doc = _M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "ownerDocument");
    const v_win = _M0FP36vectie14moondesk_2dweb6bridge3get(v_doc, "defaultView");
    const _p$5 = ".mooncode-input";
    v_input.val = _M0FP36vectie14moondesk_2dweb6bridge4call(v_target, "querySelector", [_p$5]);
    const _p$6 = ".mooncode-composer";
    const v_composer = _M0FP36vectie14moondesk_2dweb6bridge4call(v_target, "querySelector", [_p$6]);
    const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_input.val);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$7, () => {
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_composer);
      return _p$8;
    }))) {
      return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    }
    const _p$8 = "moondesk.code-composer-height";
    const v_key = _p$8;
    v_preferred.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    v_control.val = _M0FP36vectie14moondesk_2dweb6bridge7missing;
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
      const v_saved = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_win, "localStorage"), "getItem", [v_key])]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), "isFinite", [v_saved]))) {
        v_preferred.val = v_saved;
        v_preferred.val;
      }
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
    const _p$9 = () => {
      let _tmp;
      const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_win, "innerWidth"), 760, "<=");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$10)) {
        _tmp = 44;
      } else {
        _tmp = 40;
      }
      const _tmp$2 = _tmp;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
      const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_win, "innerHeight")) * _M0FP36vectie14moondesk_2dweb6bridge6number(0.4);
      return _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$2, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "max", [80, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "min", [300, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "round", [_p$11])])])]);
    };
    v_bounds.val = _p$9;
    const _p$10 = () => {
      const group_4941 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_bounds.val, []);
      const v_min = _M0FP36vectie14moondesk_2dweb6bridge3get(group_4941, "0");
      const v_max = _M0FP36vectie14moondesk_2dweb6bridge3get(group_4941, "1");
      const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_preferred.val, _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$11)) {
        return _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_input.val, "getBoundingClientRect", []), "height");
      } else {
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "max", [v_min, _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "min", [v_max, v_preferred.val])]);
      }
    };
    const v_value = _p$10;
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "createColumnResizeControl");
    const _p$11 = "composer";
    const _tmp$2 = { _0: "id", _1: _p$11 };
    const _p$12 = "Resize message input";
    const _tmp$3 = { _0: "label", _1: _p$12 };
    const _p$13 = "workspace-message-input";
    const _tmp$4 = { _0: "controls", _1: _p$13 };
    const _p$14 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
    const _tmp$5 = { _0: "direction", _1: _p$14 };
    const _p$15 = () => {
      const _p$16 = "horizontal";
      return _p$16;
    };
    const _tmp$6 = { _0: "orientation", _1: _p$15 };
    const _tmp$7 = { _0: "bounds", _1: v_bounds.val };
    const _tmp$8 = { _0: "value", _1: v_value };
    const _p$16 = (v_pixels) => {
      v_preferred.val = v_pixels;
      v_preferred.val;
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_refresh.val, []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$9 = { _0: "change", _1: _p$16 };
    const _p$17 = () => {
      v_preferred.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      v_preferred.val;
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_refresh.val, []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$10 = { _0: "reset", _1: _p$17 };
    const _p$18 = () => {
      const _bind$2 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_win, "localStorage"), "setItem", [v_key, _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_preferred.val])]);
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
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$11 = { _0: "persist", _1: _p$18 };
    const _p$19 = () => {
      const v_rect = _M0FP36vectie14moondesk_2dweb6bridge4call(v_composer, "getBoundingClientRect", []);
      return _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "width"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "height"))) ? _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "left", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "left") }, { _0: "y", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "top") }, { _0: "width", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "width") }], 3)) : _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    };
    v_control.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [v_doc, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, { _0: "rect", _1: _p$19 }], 11))]);
    v_control.val;
    const v_previous_id = _M0FP36vectie14moondesk_2dweb6bridge3get(v_input.val, "id");
    const _tmp$12 = v_input.val;
    const _p$20 = "workspace-message-input";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$12, "id", _p$20);
    const v_observer = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge3get(v_win, "ResizeObserver"), [v_refresh.val]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_observer, "observe", [v_composer]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_refresh.val, []);
    const _tmp$13 = { _0: "refresh", _1: v_refresh.val };
    const _p$21 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_observer, "disconnect", []);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_control.val, "dispose", []);
      const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "style");
      const _p$22 = "--code-composer-height";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "removeProperty", [_p$22]);
      const _p$23 = "data-resizable-composer";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_target, "removeAttribute", [_p$23]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_previous_id)) {
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_input.val, "id", v_previous_id);
      } else {
        const _tmp$15 = v_input.val;
        const _p$24 = "id";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "removeAttribute", [_p$24]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, { _0: "dispose", _1: _p$21 }], 2));
  };
  v_create_composer_row.val = _p$3;
  const _p$4 = (arg_0) => {
    const v_doc = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => _M0FP36vectie14moondesk_2dweb6bridge6global("document"));
    const v_win = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_mounted = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_specs = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_frame = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_refresh = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_schedule = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _p$5 = () => {
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_specs.val);
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const item_7015 = _bind$3[_];
          _L: {
            const v_target = _M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "querySelector", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_7015, "selector")]);
            const v_entry = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge4call(v_mounted.val, "get", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_7015, "id")]));
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_entry.val, () => {
              const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_entry.val, "target"), v_target);
              return _p$6;
            }))) {
              _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_entry.val, "controller"), "dispose", []);
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_mounted.val, "delete", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_7015, "id")]);
              v_entry.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
              v_entry.val;
            }
            const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_target);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$6)) {
              break _L;
            }
            const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_entry.val);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
              let v_controller;
              const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_7015, "id");
              const _p$8 = "code";
              const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$8);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$9)) {
                const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "createWorkbenchResizing");
                const _p$10 = () => {
                  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resizePrompt");
                  const _p$11 = ".mooncode-input";
                  return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_M0FP36vectie14moondesk_2dweb6bridge4call(v_target, "querySelector", [_p$11])]);
                };
                v_controller = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [v_target, _p$10]);
              } else {
                const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_7015, "id");
                const _p$10 = "composer";
                const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$10);
                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$11)) {
                  v_controller = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_create_composer_row.val, [v_target]);
                } else {
                  v_controller = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_create_destination_column.val, [v_target, item_7015]);
                }
              }
              const _p$10 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_controller);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$10)) {
                break _L;
              }
              v_entry.val = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "target", _1: v_target }, { _0: "controller", _1: v_controller }], 2));
              v_entry.val;
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_mounted.val, "set", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_7015, "id"), v_entry.val]);
            }
            _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_entry.val, "controller"), "refresh", []);
            break _L;
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    v_refresh.val = _p$5;
    const _p$6 = () => {
      const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_frame.val, _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _tmp = v_win.val;
      const _p$8 = () => {
        v_frame.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
        v_frame.val;
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_refresh.val, []);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      v_frame.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "requestAnimationFrame", [_p$8]);
      v_frame.val;
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    v_schedule.val = _p$6;
    v_win.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_doc, "defaultView");
    v_mounted.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
    const _p$7 = "code";
    const _tmp = { _0: "id", _1: _p$7 };
    const _p$8 = ".code-main .mooncode-center";
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, { _0: "selector", _1: _p$8 }], 2))]);
    const _p$9 = "composer";
    const _tmp$3 = { _0: "id", _1: _p$9 };
    const _p$10 = ".code-main .mooncode-chat-surface:has(.mooncode-composer)";
    v_specs.val = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_tmp$2, _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, { _0: "selector", _1: _p$10 }], 2))]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_column_destinations.val])]));
    v_frame.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_win.val, "MutationObserver");
    const _p$11 = (records) => {
      if (_M0FP36vectie14moondesk_2dweb20workspace__observers16transcript__only(records)) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_specs.val);
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$5 = 0;
      while (true) {
        const _ = _tmp$5;
        if (_ < _bind$2) {
          const item_8039 = _bind$3[_];
          const v_entry = _M0FP36vectie14moondesk_2dweb6bridge4call(v_mounted.val, "get", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_8039, "id")]);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_entry, () => {
            const _p$12 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_entry, "target"), "isConnected"));
            return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$12, () => {
              const _p$13 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_entry, "target"), "matches", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_8039, "selector")]));
              return _p$13;
            });
          }))) {
            _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_entry, "controller"), "dispose", []);
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_mounted.val, "delete", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_8039, "id")]);
          }
          _tmp$5 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_schedule.val, []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_observer = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$11]);
    const _p$12 = "app";
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "getElementById", [_p$12]), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_doc, "body"));
    const _tmp$6 = { _0: "childList", _1: true };
    const _tmp$7 = { _0: "subtree", _1: true };
    const _tmp$8 = { _0: "attributes", _1: true };
    const _p$13 = "class";
    const _p$14 = "data-workbench-focus";
    const _p$15 = "data-navigation";
    const _p$16 = "open";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_observer, "observe", [_tmp$5, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, _tmp$7, _tmp$8, { _0: "attributeFilter", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$13, _p$14, _p$15, _p$16]) }], 4))]);
    const _tmp$9 = v_win.val;
    const _p$17 = "resize";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "addEventListener", [_p$17, v_schedule.val]);
    const _p$18 = (event) => {
      if (!_M0FP36vectie14moondesk_2dweb20workspace__observers14in__transcript(_M0FP36vectie14moondesk_2dweb6bridge3get(event, "target"))) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_schedule.val, []);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const on_scroll = _p$18;
    const _p$19 = "scroll";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "addEventListener", [_p$19, on_scroll, true]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_refresh.val, []);
    const _tmp$10 = { _0: "refresh", _1: v_refresh.val };
    const _p$20 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_observer, "disconnect", []);
      const _p$21 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_frame.val, _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$21)) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_win.val, "cancelAnimationFrame", [v_frame.val]);
      }
      const _tmp$11 = v_win.val;
      const _p$22 = "resize";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "removeEventListener", [_p$22, v_schedule.val]);
      const _p$23 = "scroll";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "removeEventListener", [_p$23, on_scroll, true]);
      const _tmp$12 = v_mounted.val;
      const _p$24 = (v_entry) => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_entry, "controller"), "dispose", []);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "forEach", [_p$24]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_mounted.val, "clear", []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, { _0: "dispose", _1: _p$20 }], 2));
  };
  v_install_workspace_columns.val = _p$4;
  const _p$5 = "desk";
  const _tmp = { _0: "id", _1: _p$5 };
  const _p$6 = ".file-desk-main";
  const _tmp$2 = { _0: "selector", _1: _p$6 };
  const _p$7 = ".desk-sidebar";
  const _tmp$3 = { _0: "pane", _1: _p$7 };
  const _p$8 = "--workspace-rail";
  const _tmp$4 = { _0: "variable", _1: _p$8 };
  const _p$9 = "--desk-sidebar-height";
  const _tmp$5 = { _0: "rowVariable", _1: _p$9 };
  const _tmp$6 = { _0: "rowInitial", _1: 220 };
  const _tmp$7 = { _0: "rowMin", _1: 120 };
  const _p$10 = "Resize book list";
  const _tmp$8 = { _0: "label", _1: _p$10 };
  const _p$11 = "Resize book list height";
  const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, { _0: "rowLabel", _1: _p$11 }, { _0: "initial", _1: 240 }, { _0: "min", _1: 180 }, { _0: "max", _1: 420 }], 12));
  const _p$12 = "book";
  const _tmp$10 = { _0: "id", _1: _p$12 };
  const _p$13 = ".wiki-focus-workspace";
  const _tmp$11 = { _0: "selector", _1: _p$13 };
  const _p$14 = ".wiki-chat";
  const _tmp$12 = { _0: "pane", _1: _p$14 };
  const _p$15 = "--wiki-chat-width";
  const _tmp$13 = { _0: "variable", _1: _p$15 };
  const _p$16 = "--wiki-chat-height";
  const _tmp$14 = { _0: "rowVariable", _1: _p$16 };
  const _tmp$15 = { _0: "rowInitial", _1: 0.42 };
  const _tmp$16 = { _0: "rowMin", _1: 220 };
  const _p$17 = "Resize document chat";
  const _tmp$17 = { _0: "label", _1: _p$17 };
  const _p$18 = "Resize document chat height";
  const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, _tmp$11, _tmp$12, _tmp$13, _tmp$14, _tmp$15, _tmp$16, _tmp$17, { _0: "rowLabel", _1: _p$18 }, { _0: "initial", _1: 0.38 }, { _0: "min", _1: 280 }, { _0: "max", _1: 900 }, { _0: "ratio", _1: true }], 13));
  const _p$19 = "desk-details";
  const _tmp$19 = { _0: "id", _1: _p$19 };
  const _p$20 = ".desk-inspector[open] > .desk-details";
  const _tmp$20 = { _0: "selector", _1: _p$20 };
  const _p$21 = "--desk-details-width";
  const _tmp$21 = { _0: "variable", _1: _p$21 };
  const _p$22 = "Resize file details";
  const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$19, _tmp$20, _tmp$21, { _0: "label", _1: _p$22 }, { _0: "initial", _1: 300 }, { _0: "min", _1: 260 }, { _0: "max", _1: 640 }, { _0: "right", _1: true }, { _0: "layer", _1: 26 }], 9));
  const _p$23 = "packs";
  const _tmp$23 = { _0: "id", _1: _p$23 };
  const _p$24 = ".pack-home-main > .pack-inspector";
  const _tmp$24 = { _0: "selector", _1: _p$24 };
  const _p$25 = "--pack-inspector-width";
  const _tmp$25 = { _0: "variable", _1: _p$25 };
  const _p$26 = "Resize pack details";
  v_column_destinations.val = _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$9, _tmp$18, _tmp$22, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$23, _tmp$24, _tmp$25, { _0: "label", _1: _p$26 }, { _0: "initial", _1: 380 }, { _0: "min", _1: 300 }, { _0: "max", _1: 760 }, { _0: "right", _1: true }, { _0: "layer", _1: 161 }], 9))]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "columnDestinations", _1: v_column_destinations.val }, { _0: "createDestinationColumn", _1: v_create_destination_column.val }, { _0: "createComposerRow", _1: v_create_composer_row.val }, { _0: "installWorkspaceColumns", _1: v_install_workspace_columns.val }], 4));
}

const deskModule = _M0FP36vectie14moondesk_2dweb31workspace__columns__runtime__js10initialize({"createColumnResizeControl": deskImport0["createColumnResizeControl"], "createWorkbenchResizing": deskImport1["createWorkbenchResizing"], "resizePrompt": deskImport2["resizePrompt"]});
export const columnDestinations = deskModule["columnDestinations"];
export const createDestinationColumn = deskModule["createDestinationColumn"];
export const createComposerRow = deskModule["createComposerRow"];
export const installWorkspaceColumns = deskModule["installWorkspaceColumns"];
