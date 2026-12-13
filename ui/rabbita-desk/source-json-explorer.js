// Generated from ui/desk-web/source_json_explorer_js/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "./source-json-values.js"
import * as deskImport1 from "./source-json-copy-ui.js"
import * as deskImport2 from "./source-json-order-ui.js"
import * as deskImport3 from "./source-json-move-ui.js"
import * as deskImport4 from "./source-json-removal-ui.js"
import * as deskImport5 from "./source-json-replacement-ui.js"
import * as deskImport6 from "./source-json-insertion-ui.js"
export { changeJsonCopy as changeJsonCopy } from "./source-json-copy-ui.js"
export { changeJsonOrder as changeJsonOrder } from "./source-json-order-ui.js"
export { changeJsonMove as changeJsonMove } from "./source-json-move-ui.js"
export { changeJsonReplacement as changeJsonReplacement } from "./source-json-replacement-ui.js"
export { changeJsonInsertion as changeJsonInsertion } from "./source-json-insertion-ui.js"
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
function _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x) {
  return new _M0TPC13ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value4castGORP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
  return self;
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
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
function _M0FP36vectie14moondesk_2dweb26source__json__explorer__js10initializeN8_2adeferS114(v_url) {
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_url.val)) {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("setTimeout");
    const _p$2 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), "revokeObjectURL", [v_url.val]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_p$2, 1000]);
    return;
  } else {
    return;
  }
}
function _M0FP36vectie14moondesk_2dweb26source__json__explorer__js10initialize(bindings) {
  const v_states = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v__p_a_g_e__s_i_z_e = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v__p_r_e_v_i_e_w__s_i_z_e = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_control = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_identity = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_button = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_create_panel = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_sync_json_explorer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_act_json_explorer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = (v_action, v_label) => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$3 = "button";
    const v_item = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "createElement", [_p$3]);
    const _p$4 = "button";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_item, "type", _p$4);
    const _p$5 = "secondary-button";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_item, "className", _p$5);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "dataset");
    const _p$6 = `source-json-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_action)}`;
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "action", _p$6);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_item, "textContent", v_label);
    return v_item;
  };
  v_button.val = _p$2;
  const _p$3 = (v_surface) => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$4 = "details";
    const v_panel = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "createElement", [_p$4]);
    const _p$5 = "data-json-explorer";
    const _p$6 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel, "setAttribute", [_p$5, _p$6]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$7 = "summary";
    const v_summary = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "createElement", [_p$7]);
    const _p$8 = "Explore JSON values";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_summary, "textContent", _p$8);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = "p";
    const v_help = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "createElement", [_p$9]);
    const _p$10 = "Inspect the current draft, including unsaved changes. Downloads contain only the chosen value; they do not save the source.";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_help, "textContent", _p$10);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$11 = "input";
    const v_pointer = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "createElement", [_p$11]);
    const _p$12 = "data-json-pointer";
    const _p$13 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_pointer, "setAttribute", [_p$12, _p$13]);
    const _p$14 = "aria-label";
    const _p$15 = "JSON Pointer; empty means root";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_pointer, "setAttribute", [_p$14, _p$15]);
    const _p$16 = "/orders/0";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_pointer, "placeholder", _p$16);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$17 = "p";
    const v_status = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "createElement", [_p$17]);
    const _p$18 = "data-json-status";
    const _p$19 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_status, "setAttribute", [_p$18, _p$19]);
    const _p$20 = "role";
    const _p$21 = "status";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_status, "setAttribute", [_p$20, _p$21]);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$22 = "pre";
    const v_preview = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "createElement", [_p$22]);
    const _p$23 = "data-json-preview";
    const _p$24 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_preview, "setAttribute", [_p$23, _p$24]);
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_preview, "style");
    const _p$25 = "12rem";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$7, "maxHeight", _p$25);
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_preview, "style");
    const _p$26 = "auto";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$8, "overflow", _p$26);
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_preview, "style");
    const _p$27 = "pre-wrap";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$9, "whiteSpace", _p$27);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$28 = "div";
    const v_children = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "createElement", [_p$28]);
    const _p$29 = "data-json-children";
    const _p$30 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_children, "setAttribute", [_p$29, _p$30]);
    const _p$31 = "aria-label";
    const _p$32 = "JSON child values";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_children, "setAttribute", [_p$31, _p$32]);
    const _tmp$11 = v_button.val;
    const _p$33 = "go";
    const _p$34 = "Inspect pointer";
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_p$33, _p$34]);
    const _tmp$13 = v_button.val;
    const _p$35 = "parent";
    const _p$36 = "Parent";
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [_p$35, _p$36]);
    const _tmp$15 = v_button.val;
    const _p$37 = "root";
    const _p$38 = "Root";
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$15, [_p$37, _p$38]);
    const _tmp$17 = v_button.val;
    const _p$39 = "select";
    const _p$40 = "Select value in editor";
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$17, [_p$39, _p$40]);
    const _tmp$19 = v_button.val;
    const _p$41 = "download";
    const _p$42 = "Download value JSON";
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$19, [_p$41, _p$42]);
    const _tmp$21 = v_button.val;
    const _p$43 = "replace-open";
    const _p$44 = "Replace displayed value";
    const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$21, [_p$43, _p$44]);
    const _tmp$23 = v_button.val;
    const _p$45 = "previous";
    const _p$46 = "Previous values";
    const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$23, [_p$45, _p$46]);
    const _tmp$25 = v_button.val;
    const _p$47 = "next";
    const _p$48 = "Next values";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel, "append", [v_summary, v_help, v_pointer, _tmp$12, _tmp$14, _tmp$16, v_status, _tmp$18, _tmp$20, _tmp$22, v_preview, v_children, _tmp$24, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$25, [_p$47, _p$48])]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "createJsonReplacementPanel"), [v_panel, v_button.val]);
    const _tmp$26 = v_button.val;
    const _p$49 = "insert-open";
    const _p$50 = "Insert member or item";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$26, [_p$49, _p$50])]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "createJsonInsertionPanel"), [v_panel, v_button.val]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "createJsonRemovalPanel"), [v_panel, v_button.val]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "createJsonMovePanel"), [v_panel, v_button.val]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "createJsonCopyPanel"), [v_panel, v_button.val]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "createJsonOrderPanel"), [v_panel, v_button.val]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_surface, "append", [v_panel]);
    return v_panel;
  };
  v_create_panel.val = _p$3;
  const _p$4 = (v_parts) => {
    const v_message = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface");
    const _p$5 = "[data-json-explorer]";
    const v_panel = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$5]));
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "language");
    const _p$6 = "JSON";
    const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$6);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_panel.val)) {
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_panel.val, "hidden", true);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_states.val, "delete", [v_panel.val]);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resetJsonReplacement"), [v_panel.val]);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resetJsonInsertion"), [v_panel.val]);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resetJsonRemoval"), [v_panel.val]);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resetJsonMove"), [v_panel.val]);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resetJsonCopy"), [v_panel.val]);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resetJsonOrder"), [v_panel.val]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_panel.val);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
      v_panel.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_create_panel.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface")]);
      v_panel.val;
    }
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_panel.val, "hidden", false);
    const v_state = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge4call(v_states.val, "get", [v_panel.val]));
    const v_key = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_identity.val, [v_parts]);
    const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_state.val);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$9, () => {
      const _p$10 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "identity"), v_key);
      return _p$10;
    }))) {
      const _tmp$3 = { _0: "identity", _1: v_key };
      const _p$10 = "";
      v_state.val = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, { _0: "pointer", _1: _p$10 }, { _0: "page", _1: 0 }, { _0: "text", _1: _M0FP36vectie14moondesk_2dweb6bridge11null__value }, { _0: "root", _1: _M0FP36vectie14moondesk_2dweb6bridge11null__value }, { _0: "node", _1: _M0FP36vectie14moondesk_2dweb6bridge11null__value }, { _0: "generation", _1: 0 }], 7));
      v_state.val;
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_states.val, "set", [v_panel.val, v_state.val]);
      const _tmp$4 = v_control.val;
      const _tmp$5 = v_panel.val;
      const _p$11 = "pointer";
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_tmp$5, _p$11]);
      const _p$12 = "";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$6, "value", _p$12);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resetJsonReplacement"), [v_panel.val]);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resetJsonInsertion"), [v_panel.val]);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resetJsonRemoval"), [v_panel.val]);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resetJsonMove"), [v_panel.val]);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resetJsonCopy"), [v_panel.val]);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resetJsonOrder"), [v_panel.val]);
    }
    const v_signature = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "value"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "disabled"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "pointer"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "page")])]);
    const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "signature"), v_signature);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$10)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "signature", v_signature);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "generation", _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "generation"), 1));
    const _p$11 = "";
    let v_error = _p$11;
    const _p$12 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "text"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "value"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$12)) {
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "text", _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "value"));
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "root", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      const _tmp$3 = v_state.val;
      const _p$13 = "";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "parseError", _p$13);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "page", 0);
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "root", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseJsonDocument"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "text")]));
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
        const _Err = _bind;
        const _failure = _Err._0;
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "parseError", _M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "message"));
      }
    }
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "node", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "parseError"))) {
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Error"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "parseError")])));
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "node", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resolveJsonPointer"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "root"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "pointer")]));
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
      const _Err = _bind;
      const _failure = _Err._0;
      v_error = _M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "message");
      v_error;
    }
    const v_children = _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "node")) ? _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "jsonChildPointers"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "node"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "pointer")]) : _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const _tmp$3 = v_state.val;
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "page");
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
    const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_children, "length")) / _M0FP36vectie14moondesk_2dweb6bridge6number(v__p_a_g_e__s_i_z_e.val);
    const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "ceil", [_p$13])) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "page", _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "min", [_tmp$5, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "max", [0, _p$14])]));
    const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "page")) * _M0FP36vectie14moondesk_2dweb6bridge6number(v__p_a_g_e__s_i_z_e.val);
    const v_start = _p$15;
    let v_raw;
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "node"))) {
      v_raw = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "text"), "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "node"), "start"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "node"), "end")]);
    } else {
      const _p$16 = "";
      v_raw = _p$16;
    }
    v_message.val = _M0FP36vectie14moondesk_2dweb6bridge11alternative(v_error, () => {
      const _p$16 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "pointer"), () => {
        const _p$17 = "(root)";
        return _p$17;
      }))} · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "node"), "type"))} · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_raw, "length"))} UTF-16 units · `;
      let _tmp$8;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_children, "length"))) {
        const _p$17 = `children ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_start, 1))}–${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "min", [_M0FP36vectie14moondesk_2dweb6bridge3add(v_start, v__p_a_g_e__s_i_z_e.val), _M0FP36vectie14moondesk_2dweb6bridge3get(v_children, "length")]))} of ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_children, "length"))}`;
        _tmp$8 = _p$17;
      } else {
        const _p$17 = "no child values";
        _tmp$8 = _p$17;
      }
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$16, _tmp$8);
      let _tmp$10;
      const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_raw, "length"), v__p_r_e_v_i_e_w__s_i_z_e.val, ">");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$17)) {
        const _p$18 = " · preview shortened; selection and download include the full value";
        _tmp$10 = _p$18;
      } else {
        const _p$18 = "";
        _tmp$10 = _p$18;
      }
      return _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$9, _tmp$10);
    });
    const _tmp$8 = v_control.val;
    const _tmp$9 = v_panel.val;
    const _p$16 = "status";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_tmp$9, _p$16]), "textContent", v_message.val);
    const _tmp$10 = v_control.val;
    const _tmp$11 = v_panel.val;
    const _p$17 = "preview";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_tmp$11, _p$17]), "textContent", _M0FP36vectie14moondesk_2dweb6bridge4call(v_raw, "slice", [0, v__p_r_e_v_i_e_w__s_i_z_e.val]));
    const _tmp$12 = v_control.val;
    const _tmp$13 = v_panel.val;
    const _p$18 = "pointer";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [_tmp$13, _p$18]), "disabled", _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "disabled"));
    const _p$19 = (v_action, v_unavailable) => {
      const _tmp$14 = v_panel.val;
      const _p$20 = `[data-action=\"source-json-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_action)}\"]`;
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "querySelector", [_p$20]), "disabled", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "disabled"), () => v_unavailable));
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_set_disabled = _p$19;
    const _p$20 = "go";
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_set_disabled, [_p$20, false]);
    const _p$21 = "parent";
    const _p$22 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "pointer"));
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_set_disabled, [_p$21, _p$22]);
    const _p$23 = "root";
    const _p$24 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "pointer"));
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_set_disabled, [_p$23, _p$24]);
    const _p$25 = "select";
    const _p$26 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "node"));
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_set_disabled, [_p$25, _p$26]);
    const _p$27 = "download";
    const _p$28 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "node"));
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_set_disabled, [_p$27, _p$28]);
    const _p$29 = "replace-open";
    const _p$30 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "node"));
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_set_disabled, [_p$29, _p$30]);
    const _p$31 = "insert-open";
    const _p$32 = "object";
    const _p$33 = "array";
    const _p$34 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$32, _p$33]), "includes", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "node"), "type")]));
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_set_disabled, [_p$31, _p$34]);
    const _p$35 = "previous";
    const _p$36 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "page"), 0);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_set_disabled, [_p$35, _p$36]);
    const _p$37 = "next";
    const _p$38 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3add(v_start, v__p_a_g_e__s_i_z_e.val), _M0FP36vectie14moondesk_2dweb6bridge3get(v_children, "length"), ">=");
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_set_disabled, [_p$37, _p$38]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "signature", _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "value"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "disabled"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "pointer"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "page")])]));
    const _tmp$14 = v_control.val;
    const _tmp$15 = v_panel.val;
    const _p$39 = "children";
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$14, [_tmp$15, _p$39]);
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_children, "slice", [v_start, _M0FP36vectie14moondesk_2dweb6bridge3add(v_start, v__p_a_g_e__s_i_z_e.val)]);
    const _p$40 = (v_child) => {
      const _tmp$19 = v_button.val;
      const _p$41 = "child";
      const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_child, "key")]));
      const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_child, "node"), "type"));
      let _tmp$22;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_child, "ambiguous"))) {
        const _p$42 = " · duplicate key; inspect parent";
        _tmp$22 = _p$42;
      } else {
        const _p$42 = "";
        _tmp$22 = _p$42;
      }
      const _p$42 = `${_tmp$20} · ${_tmp$21}${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$22)}`;
      const v_item = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$19, [_p$41, _p$42]);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "dataset"), "jsonTarget", _M0FP36vectie14moondesk_2dweb6bridge3get(v_child, "pointer"));
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "dataset"), "jsonSnapshot", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "generation")]));
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_item, "disabled", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "disabled"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_child, "ambiguous")));
      return v_item;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "replaceChildren", _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$18, "map", [_p$40])])]));
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "syncJsonReplacement"), [v_parts, v_panel.val, v_state.val]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "syncJsonInsertion"), [v_parts, v_panel.val, v_state.val]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "syncJsonRemoval"), [v_parts, v_panel.val, v_state.val]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "syncJsonMove"), [v_parts, v_panel.val, v_state.val]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "syncJsonCopy"), [v_parts, v_panel.val, v_state.val]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "syncJsonOrder"), [v_parts, v_panel.val, v_state.val]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_sync_json_explorer.val = _p$4;
  const _p$5 = (v_parts, v_action, v_reveal) => {
    const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_parts);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$6, () => {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "language");
      const _p$7 = "JSON";
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp, _p$7);
      return _p$8;
    }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "disabled")), () => {
      const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface"), "isConnected"));
      return _p$7;
    }))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface");
    const _p$7 = "[data-json-explorer]";
    const v_panel = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$7]);
    const v_before = _M0FP36vectie14moondesk_2dweb6bridge4call(v_states.val, "get", [v_panel]);
    const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_before);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$8, () => {
      const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_before, "identity"), _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_identity.val, [v_parts]));
      return _p$9;
    }), () => {
      const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_before, "text"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "value"));
      return _p$9;
    }))) {
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sync_json_explorer.val, [v_parts]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_panel)) {
        const _tmp$2 = v_control.val;
        const _p$9 = "status";
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [v_panel, _p$9]);
        const _p$10 = "Draft changed. Inspect the refreshed value before selecting, downloading or replacing.";
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "textContent", _p$10);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_action, "dataset"), "action");
    const _p$9 = "source-json-";
    const v_kind = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(_p$9, "length")]);
    const _p$10 = "copy-";
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_kind, "startsWith", [_p$10]))) {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "actJsonCopy");
      const _p$11 = "copy-";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [v_parts, v_panel, v_before, _M0FP36vectie14moondesk_2dweb6bridge4call(v_kind, "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(_p$11, "length")])]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _p$11 = "order-";
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_kind, "startsWith", [_p$11]))) {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "actJsonOrder");
      const _p$12 = "order-";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [v_parts, v_panel, v_before, _M0FP36vectie14moondesk_2dweb6bridge4call(v_kind, "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(_p$12, "length")])]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _p$12 = "move-";
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_kind, "startsWith", [_p$12]))) {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "actJsonMove");
      const _p$13 = "move-";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [v_parts, v_panel, v_before, _M0FP36vectie14moondesk_2dweb6bridge4call(v_kind, "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(_p$13, "length")])]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _p$13 = "remove-";
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_kind, "startsWith", [_p$13]))) {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "actJsonRemoval");
      const _p$14 = "remove-";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [v_parts, v_panel, v_before, _M0FP36vectie14moondesk_2dweb6bridge4call(v_kind, "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(_p$14, "length")])]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _p$14 = "insert-";
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_kind, "startsWith", [_p$14]))) {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "actJsonInsertion");
      const _p$15 = "insert-";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [v_parts, v_panel, v_before, _M0FP36vectie14moondesk_2dweb6bridge4call(v_kind, "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(_p$15, "length")])]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _p$15 = "replace-";
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_kind, "startsWith", [_p$15]))) {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "actJsonReplacement");
      const _p$16 = "replace-";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [v_parts, v_panel, v_before, _M0FP36vectie14moondesk_2dweb6bridge4call(v_kind, "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(_p$16, "length")])]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _p$16 = "go";
    const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_kind, _p$16);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$17)) {
      const _tmp$3 = v_control.val;
      const _p$18 = "pointer";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_before, "pointer", _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [v_panel, _p$18]), "value"));
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_before, "page", 0);
    } else {
      const _p$18 = "root";
      const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_kind, _p$18);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$19)) {
        const _p$20 = "";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_before, "pointer", _p$20);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_before, "page", 0);
      } else {
        const _p$20 = "parent";
        const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_kind, _p$20);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$21)) {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_before, "pointer");
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_before, "pointer");
          const _p$22 = "/";
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_before, "pointer", _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "slice", [0, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "lastIndexOf", [_p$22])]));
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_before, "page", 0);
        } else {
          const _p$22 = "child";
          const _p$23 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_kind, _p$22);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$23)) {
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_action, "disabled"), () => {
              const _p$24 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_action, "dataset"), "jsonSnapshot"), _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_before, "generation")]));
              return _p$24;
            }))) {
              return _M0FP36vectie14moondesk_2dweb6bridge7missing;
            }
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_before, "pointer", _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_action, "dataset"), "jsonTarget"));
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_before, "page", 0);
          } else {
            const _p$24 = "previous";
            const _p$25 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_kind, _p$24);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$25)) {
              const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
              const _p$26 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_before, "page")) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_before, "page", _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "max", [0, _p$26]));
            } else {
              const _p$26 = "next";
              const _p$27 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_kind, _p$26);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$27)) {
                _M0FP36vectie14moondesk_2dweb6bridge3put(v_before, "page", _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_before, "page"), 1));
              } else {
                const _p$28 = "select";
                const _p$29 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_kind, _p$28);
                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$29, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_before, "node")))) {
                  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_before, "text"), "slice", [0, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_before, "node"), "start")]);
                  const _p$30 = "\n";
                  const v_line = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "split", [_p$30]), "length");
                  _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reveal, [v_parts, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "path", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface"), "dataset"), "sourcePath") }, { _0: "start", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_before, "node"), "start") }, { _0: "end", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_before, "node"), "end") }, { _0: "line", _1: v_line }], 4))]);
                  return _M0FP36vectie14moondesk_2dweb6bridge7missing;
                } else {
                  const _p$30 = "download";
                  const _p$31 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_kind, _p$30);
                  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$31, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_before, "node")))) {
                    const v_url = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
                    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
                      const v_raw = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_before, "text"), "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_before, "node"), "start"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_before, "node"), "end")]);
                      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("URL");
                      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Blob");
                      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4list([v_raw]);
                      const _p$32 = "application/json;charset=utf-8";
                      v_url.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "createObjectURL", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_tmp$5, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "type", _1: _p$32 }], 1))])]);
                      v_url.val;
                      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
                      const _p$33 = "a";
                      const v_link = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "createElement", [_p$33]);
                      _M0FP36vectie14moondesk_2dweb6bridge3put(v_link, "href", v_url.val);
                      const _p$34 = "json-value.json";
                      _M0FP36vectie14moondesk_2dweb6bridge3put(v_link, "download", _p$34);
                      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "body"), "append", [v_link]);
                      _M0FP36vectie14moondesk_2dweb6bridge4call(v_link, "click", []);
                      _M0FP36vectie14moondesk_2dweb6bridge4call(v_link, "remove", []);
                      const _tmp$7 = v_control.val;
                      const _p$35 = "status";
                      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [v_panel, _p$35]);
                      const _p$36 = "JSON value download requested from the current draft. The source is unchanged.";
                      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$8, "textContent", _p$36);
                      return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
                    });
                    if (_bind.$tag === 1) {
                      const _Ok = _bind;
                      const _x = _Ok._0;
                      if (_x.$tag === 1) {
                        const _Some = _x;
                        const _result = _Some._0;
                        _M0FP36vectie14moondesk_2dweb26source__json__explorer__js10initializeN8_2adeferS114(v_url);
                        return _result;
                      }
                    } else {
                      const _Err = _bind;
                      const _failure = _Err._0;
                      const _tmp$3 = v_control.val;
                      const _p$32 = "status";
                      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [v_panel, _p$32]);
                      const _p$33 = `Could not download JSON value: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "message"))}`;
                      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$4, "textContent", _p$33);
                    }
                    _M0FP36vectie14moondesk_2dweb26source__json__explorer__js10initializeN8_2adeferS114(v_url);
                    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
                  } else {
                    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
                  }
                }
              }
            }
          }
        }
      }
    }
    const _tmp$3 = v_control.val;
    const _p$18 = "pointer";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [v_panel, _p$18]), "value", _M0FP36vectie14moondesk_2dweb6bridge3get(v_before, "pointer"));
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sync_json_explorer.val, [v_parts]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_act_json_explorer.val = _p$5;
  v_states.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("WeakMap"), []);
  v__p_a_g_e__s_i_z_e.val = 50;
  v__p_r_e_v_i_e_w__s_i_z_e.val = 4000;
  const _p$6 = (v_panel, v_name) => {
    const _p$7 = `[data-json-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_name)}]`;
    return _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel, "querySelector", [_p$7]);
  };
  v_control.val = _p$6;
  const _p$7 = (v_parts) => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface"), "dataset"), "workspaceId"), () => {
    const _p$8 = "";
    return _p$8;
  }), _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface"), "dataset"), "sourcePath"), () => {
    const _p$8 = "";
    return _p$8;
  })])]);
  v_identity.val = _p$7;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "syncJsonExplorer", _1: v_sync_json_explorer.val }, { _0: "actJsonExplorer", _1: v_act_json_explorer.val }], 2));
}

const deskModule = _M0FP36vectie14moondesk_2dweb26source__json__explorer__js10initialize({"parseJsonDocument": deskImport0["parseJsonDocument"], "resolveJsonPointer": deskImport0["resolveJsonPointer"], "jsonChildPointers": deskImport0["jsonChildPointers"], "createJsonCopyPanel": deskImport1["createJsonCopyPanel"], "resetJsonCopy": deskImport1["resetJsonCopy"], "syncJsonCopy": deskImport1["syncJsonCopy"], "actJsonCopy": deskImport1["actJsonCopy"], "createJsonOrderPanel": deskImport2["createJsonOrderPanel"], "resetJsonOrder": deskImport2["resetJsonOrder"], "syncJsonOrder": deskImport2["syncJsonOrder"], "actJsonOrder": deskImport2["actJsonOrder"], "createJsonMovePanel": deskImport3["createJsonMovePanel"], "resetJsonMove": deskImport3["resetJsonMove"], "syncJsonMove": deskImport3["syncJsonMove"], "actJsonMove": deskImport3["actJsonMove"], "createJsonRemovalPanel": deskImport4["createJsonRemovalPanel"], "resetJsonRemoval": deskImport4["resetJsonRemoval"], "syncJsonRemoval": deskImport4["syncJsonRemoval"], "actJsonRemoval": deskImport4["actJsonRemoval"], "createJsonReplacementPanel": deskImport5["createJsonReplacementPanel"], "syncJsonReplacement": deskImport5["syncJsonReplacement"], "resetJsonReplacement": deskImport5["resetJsonReplacement"], "actJsonReplacement": deskImport5["actJsonReplacement"], "createJsonInsertionPanel": deskImport6["createJsonInsertionPanel"], "syncJsonInsertion": deskImport6["syncJsonInsertion"], "resetJsonInsertion": deskImport6["resetJsonInsertion"], "actJsonInsertion": deskImport6["actJsonInsertion"]});
export const syncJsonExplorer = deskModule["syncJsonExplorer"];
export const actJsonExplorer = deskModule["actJsonExplorer"];
