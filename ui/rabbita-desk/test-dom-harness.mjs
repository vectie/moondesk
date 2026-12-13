// Generated from ui/desk-web/test_dom_harness_mjs/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "jsdom"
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
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None() {}
_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None.prototype.$tag = 0;
function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some.prototype.$tag = 1;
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
function _M0FP36vectie14moondesk_2dweb6bridge6remove(target, key) {
  return _M0FP36vectie14moondesk_2dweb6bridge7present(target) ? _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Reflect"), "deleteProperty", [target, key]) : true;
}
function _M0FP36vectie14moondesk_2dweb23test__dom__harness__mjs10initialize(bindings) {
  const v_void_elements = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_boolean_attributes = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_escape_text = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_escape_attribute = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_serialize_node = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_render_with_d_o_m = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p = (v_node) => {
    const v_attributes = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "nodeType"), 3);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
      let _tmp;
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "parentElement"), "namespaceURI");
      const _p$3 = "http://www.w3.org/1999/xhtml";
      const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$3);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$4, () => {
        const _p$5 = "script";
        const _p$6 = "style";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$5, _p$6]), "includes", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "parentElement"), "localName")]);
      }))) {
        _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "data");
      } else {
        _tmp = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_escape_text.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "data")]);
      }
      return _tmp;
    }
    const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "nodeType"), 8);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$3)) {
      const _p$4 = `<!--${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "data"))}-->`;
      return _p$4;
    }
    const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "nodeType"), 1);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$4)) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "childNodes")])])), "map", [v_serialize_node.val]);
      const _p$5 = "";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "join", [_p$5]);
    }
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "attributes")])]));
    const _p$5 = (v_attribute) => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_attribute, "value");
      const _p$6 = "";
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$6);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$7, () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_boolean_attributes.val, "has", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_attribute, "name")])))) {
        const _p$8 = ` ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_attribute, "name"))}`;
        return _p$8;
      } else {
        const _p$8 = ` ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_attribute, "name"))}=\"${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_escape_attribute.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_attribute, "value")]))}\"`;
        return _p$8;
      }
    };
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "map", [_p$5]);
    const _p$6 = "";
    v_attributes.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "join", [_p$6]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "namespaceURI");
    const _p$7 = "http://www.w3.org/2000/svg";
    const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$7);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$8, () => {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "localName");
      const _p$9 = "svg";
      const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$9);
      return _p$10;
    }), () => {
      const _p$9 = "xmlns";
      const _p$10 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_node, "hasAttribute", [_p$9]));
      return _p$10;
    }))) {
      const _p$9 = ` xmlns=\"${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "namespaceURI"))}\"${_M0FP36vectie14moondesk_2dweb6bridge4text(v_attributes.val)}`;
      v_attributes.val = _p$9;
      v_attributes.val;
    }
    const _p$9 = `<${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "localName"))}${_M0FP36vectie14moondesk_2dweb6bridge4text(v_attributes.val)}>`;
    const v_opening = _p$9;
    let v_children;
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "localName");
    const _p$10 = "template";
    const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$10);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$11, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "content")))) {
      v_children = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "content"), "childNodes");
    } else {
      v_children = _M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "childNodes");
    }
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "namespaceURI");
    const _p$12 = "http://www.w3.org/1999/xhtml";
    const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$5, _p$12);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$13, () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_void_elements.val, "has", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "localName")])))) {
      return v_opening;
    } else {
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4text(v_opening);
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_children])])), "map", [v_serialize_node.val]);
      const _p$14 = "";
      const _p$15 = `${_tmp$6}${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "join", [_p$14]))}</${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "localName"))}>`;
      return _p$15;
    }
  };
  v_serialize_node.val = _p;
  const _p$2 = (v_mount, arg_1) => {
    const v_rabbita_snapshot = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => false);
    const v_create_comment = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "JSDOM");
    const _p$3 = "<!doctype html><html><body><div id=\"rabbita-test-root\"></div></body></html>";
    const _p$4 = "http://localhost.test/";
    const v_dom = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$3, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "url", _1: _p$4 }, { _0: "pretendToBeVisual", _1: true }], 2))]);
    const v_window = _M0FP36vectie14moondesk_2dweb6bridge3get(v_dom, "window");
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_window, "document");
    const _p$5 = "rabbita-test-root";
    const v_root = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "getElementById", [_p$5]);
    const v_markers = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("WeakSet"), []);
    v_create_comment.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_window, "document"), "createComment"), "bind", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_window, "document")]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_window, "document");
    const _p$6 = (v_text) => {
      const v_node = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_create_comment.val, [v_text]);
      const _p$7 = "start";
      const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_text, _p$7);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$8, () => {
        const _p$9 = "end";
        const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_text, _p$9);
        return _p$10;
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_markers, "add", [v_node]);
      }
      return v_node;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "createComment", _p$6);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_window, "MutationObserver");
    const _p$7 = () => _M0FP36vectie14moondesk_2dweb6bridge7missing;
    const v_observer = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$7]);
    const _p$8 = "window";
    const _p$9 = "document";
    const _p$10 = "navigator";
    const _p$11 = "location";
    const _p$12 = "history";
    const _p$13 = "Node";
    const _p$14 = "Element";
    const _p$15 = "HTMLElement";
    const _p$16 = "SVGElement";
    const _p$17 = "HTMLInputElement";
    const _p$18 = "HTMLTextAreaElement";
    const _p$19 = "HTMLSelectElement";
    const _p$20 = "HTMLButtonElement";
    const _p$21 = "HTMLDialogElement";
    const _p$22 = "Event";
    const _p$23 = "MouseEvent";
    const _p$24 = "KeyboardEvent";
    const _p$25 = "CustomEvent";
    const _p$26 = "Text";
    const _p$27 = "DocumentFragment";
    const _p$28 = "MutationObserver";
    const _p$29 = "requestAnimationFrame";
    const _p$30 = "cancelAnimationFrame";
    const _p$31 = "fetch";
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$8, _p$9, _p$10, _p$11, _p$12, _p$13, _p$14, _p$15, _p$16, _p$17, _p$18, _p$19, _p$20, _p$21, _p$22, _p$23, _p$24, _p$25, _p$26, _p$27, _p$28, _p$29, _p$30, _p$31]);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "getOwnPropertyNames", [v_window]);
    const _p$32 = (v_name) => {
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$33 = "^(?:HTML|SVG).+Element$";
      const _p$34 = "";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$7, [_p$33, _p$34]), "test", [v_name]);
    };
    const v_names = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "concat", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "filter", [_p$32])]);
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("Map");
    const _p$33 = (v_name) => _M0FP36vectie14moondesk_2dweb6bridge4list([v_name, _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "getOwnPropertyDescriptor", [_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), v_name])]);
    const v_previous = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$7, [_M0FP36vectie14moondesk_2dweb6bridge4call(v_names, "map", [_p$33])]);
    const outcome = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_names);
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$8 = 0;
      while (true) {
        const _ = _tmp$8;
        if (_ < _bind$2) {
          const item_3521 = _bind$3[_];
          let v_value;
          const _p$34 = "window";
          const _p$35 = _M0FP36vectie14moondesk_2dweb6bridge5equal(item_3521, _p$34);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$35)) {
            v_value = v_window;
          } else {
            const _p$36 = "fetch";
            const _p$37 = _M0FP36vectie14moondesk_2dweb6bridge5equal(item_3521, _p$36);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$37)) {
              const _p$38 = () => {
                const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
                const _p$39 = "DOM projection must not make network requests";
                return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$9, [_p$39]));
              };
              v_value = _p$38;
            } else {
              const _p$38 = "requestAnimationFrame";
              const _p$39 = _M0FP36vectie14moondesk_2dweb6bridge5equal(item_3521, _p$38);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$39, () => {
                const _p$40 = "cancelAnimationFrame";
                const _p$41 = _M0FP36vectie14moondesk_2dweb6bridge5equal(item_3521, _p$40);
                return _p$41;
              }))) {
                v_value = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_window, _M0FP36vectie14moondesk_2dweb6bridge4text(item_3521)), "bind", [v_window]);
              } else {
                v_value = _M0FP36vectie14moondesk_2dweb6bridge3get(v_window, _M0FP36vectie14moondesk_2dweb6bridge4text(item_3521));
              }
            }
          }
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "defineProperty", [_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), item_3521, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "configurable", _1: true }, { _0: "writable", _1: true }, { _0: "value", _1: v_value }], 3))]);
          _tmp$8 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_observer, "observe", [v_root, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "childList", _1: true }], 1))]);
      const _p$34 = "rabbita-test-root";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_mount, [_p$34]);
      const v_records = _M0FP36vectie14moondesk_2dweb6bridge4call(v_observer, "takeRecords", []);
      const v_bootstrap = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_rabbita_snapshot)) {
        v_bootstrap.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_records, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "addedNodes"), _M0FP36vectie14moondesk_2dweb6bridge4text(0));
        v_bootstrap.val;
        const _p$35 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_records, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "target"), v_root);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$35, () => {
          const _p$36 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_records, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "addedNodes"), "length"), 1);
          return _p$36;
        }), () => {
          const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_bootstrap.val, "localName");
          const _p$36 = "div";
          const _p$37 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$9, _p$36);
          return _p$37;
        }), () => {
          const _p$36 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_bootstrap.val, "childNodes"), "length"), 0);
          return _p$36;
        }))) {
          const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$36 = "Unsupported Rabbita mount bootstrap; projection snapshot cannot be normalized";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$9, [_p$36])));
        }
      }
      const v_snapshot = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "cloneNode", [true]);
      const v_pairs = _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge4list([v_root, v_snapshot])]);
      while (true) {
        const _p$35 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_pairs, "length"), 0, ">");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$35)) {
          const group_4546 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_pairs, "pop", []);
          const v_original = _M0FP36vectie14moondesk_2dweb6bridge3get(group_4546, "0");
          const v_copy = _M0FP36vectie14moondesk_2dweb6bridge3get(group_4546, "1");
          const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_original, "localName");
          const _p$36 = "input";
          const _p$37 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$9, _p$36);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$37)) {
            const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_original, "value");
            const _p$38 = "";
            const _p$39 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$10, _p$38);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$39, () => {
              const _p$40 = "value";
              return _M0FP36vectie14moondesk_2dweb6bridge4call(v_original, "hasAttribute", [_p$40]);
            }))) {
              const _p$40 = "value";
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_copy, "setAttribute", [_p$40, _M0FP36vectie14moondesk_2dweb6bridge3get(v_original, "value")]);
            }
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_original, "checked"))) {
              const _p$40 = "checked";
              const _p$41 = "";
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_copy, "setAttribute", [_p$40, _p$41]);
            } else {
              const _p$40 = "checked";
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_copy, "removeAttribute", [_p$40]);
            }
          } else {
            const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_original, "localName");
            const _p$38 = "textarea";
            const _p$39 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$10, _p$38);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$39)) {
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_copy, "textContent", _M0FP36vectie14moondesk_2dweb6bridge3get(v_original, "value"));
              continue;
            } else {
              const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_original, "localName");
              const _p$40 = "option";
              const _p$41 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$11, _p$40);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$41)) {
                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_original, "selected"))) {
                  const _p$42 = "selected";
                  const _p$43 = "";
                  _M0FP36vectie14moondesk_2dweb6bridge4call(v_copy, "setAttribute", [_p$42, _p$43]);
                } else {
                  const _p$42 = "selected";
                  _M0FP36vectie14moondesk_2dweb6bridge4call(v_copy, "removeAttribute", [_p$42]);
                }
              }
            }
          }
          const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_original, "localName");
          const _p$38 = "template";
          const _p$39 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$10, _p$38);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$39, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_original, "content")))) {
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_pairs, "push", [_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_original, "content"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_copy, "content")])]);
          }
          const v_originals = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_original, "childNodes")])]));
          const v_copies = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_copy, "childNodes")])]));
          const v_index = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
          while (true) {
            const _p$40 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_originals, "length"), "<");
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$40)) {
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_rabbita_snapshot, () => {
                const _p$41 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_originals, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val)), v_bootstrap.val);
                return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$41, () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_markers, "has", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_originals, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val))]));
              }))) {
                _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_copies, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val)), "remove", []);
              } else {
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_pairs, "push", [_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_originals, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val)), _M0FP36vectie14moondesk_2dweb6bridge3get(v_copies, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val))])]);
              }
              v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
              v_index.val;
              continue;
            } else {
              break;
            }
          }
          continue;
        } else {
          break;
        }
      }
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_snapshot, "childNodes")])])), "map", [v_serialize_node.val]);
      const _p$35 = "";
      return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "join", [_p$35]));
    });
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_observer, "disconnect", []);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_window, "close", []);
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_previous);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$8 = 0;
    while (true) {
      const _ = _tmp$8;
      if (_ < _bind$2) {
        const item_6022 = _bind$3[_];
        const v_name = _M0FP36vectie14moondesk_2dweb6bridge3get(item_6022, "0");
        const v_descriptor = _M0FP36vectie14moondesk_2dweb6bridge3get(item_6022, "1");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_descriptor)) {
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "defineProperty", [_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), v_name, v_descriptor]);
        } else {
          _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_name));
        }
        _tmp$8 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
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
  v_render_with_d_o_m.val = _p$2;
  const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Set");
  const _p$3 = "area";
  const _p$4 = "base";
  const _p$5 = "br";
  const _p$6 = "col";
  const _p$7 = "embed";
  const _p$8 = "hr";
  const _p$9 = "img";
  const _p$10 = "input";
  const _p$11 = "link";
  const _p$12 = "meta";
  const _p$13 = "param";
  const _p$14 = "source";
  const _p$15 = "track";
  const _p$16 = "wbr";
  v_void_elements.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_M0FP36vectie14moondesk_2dweb6bridge4list([_p$3, _p$4, _p$5, _p$6, _p$7, _p$8, _p$9, _p$10, _p$11, _p$12, _p$13, _p$14, _p$15, _p$16])]);
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Set");
  const _p$17 = "open";
  const _p$18 = "checked";
  const _p$19 = "disabled";
  const _p$20 = "selected";
  const _p$21 = "required";
  const _p$22 = "multiple";
  const _p$23 = "autofocus";
  const _p$24 = "readonly";
  const _p$25 = "hidden";
  const _p$26 = "controls";
  const _p$27 = "loop";
  const _p$28 = "muted";
  const _p$29 = "autoplay";
  const _p$30 = "async";
  const _p$31 = "defer";
  const _p$32 = "novalidate";
  const _p$33 = "formnovalidate";
  const _p$34 = "reversed";
  const _p$35 = "ismap";
  const _p$36 = "nomodule";
  const _p$37 = "allowfullscreen";
  const _p$38 = "playsinline";
  v_boolean_attributes.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_M0FP36vectie14moondesk_2dweb6bridge4list([_p$17, _p$18, _p$19, _p$20, _p$21, _p$22, _p$23, _p$24, _p$25, _p$26, _p$27, _p$28, _p$29, _p$30, _p$31, _p$32, _p$33, _p$34, _p$35, _p$36, _p$37, _p$38])]);
  const _p$39 = (v_value) => {
    const _p$40 = "&";
    const _p$41 = "&amp;";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_value, "replaceAll", [_p$40, _p$41]);
    const _p$42 = "<";
    const _p$43 = "&lt;";
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "replaceAll", [_p$42, _p$43]);
    const _p$44 = ">";
    const _p$45 = "&gt;";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "replaceAll", [_p$44, _p$45]);
  };
  v_escape_text.val = _p$39;
  const _p$40 = (v_value) => {
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_escape_text.val, [v_value]);
    const _p$41 = "\"";
    const _p$42 = "&quot;";
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "replaceAll", [_p$41, _p$42]);
    const _p$43 = "'";
    const _p$44 = "&#39;";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "replaceAll", [_p$43, _p$44]);
  };
  v_escape_attribute.val = _p$40;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "renderWithDOM", _1: v_render_with_d_o_m.val }], 1));
}

const deskModule = _M0FP36vectie14moondesk_2dweb23test__dom__harness__mjs10initialize({"JSDOM": deskImport0["JSDOM"]});
export const renderWithDOM = deskModule["renderWithDOM"];
