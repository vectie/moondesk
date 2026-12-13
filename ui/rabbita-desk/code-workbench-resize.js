// Generated from ui/desk-web/code_workbench_resize_js/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "./column-resize-control.js"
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
function _M0FP36vectie14moondesk_2dweb27code__workbench__resize__js10initialize(bindings) {
  const v_clamp = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_storage_key = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_column_sizes = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_chat_column = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_create_workbench_resizing = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = (v_width, arg_1) => {
    const v_navigation = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => 240);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
    const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_width) - _M0FP36vectie14moondesk_2dweb6bridge6number(640);
    const v_nav_max = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "max", [180, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "min", [420, _p$3])]);
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "navigation", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "round", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_clamp.val, [v_navigation, 180, v_nav_max])]) }, { _0: "navMax", _1: v_nav_max }], 2));
  };
  v_column_sizes.val = _p$2;
  const _p$3 = (v_width, arg_1) => {
    const v_fraction = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => 0.49);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
    const _tmp$2 = v_clamp.val;
    const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_width) * _M0FP36vectie14moondesk_2dweb6bridge6number(v_fraction);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
    const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_width) - _M0FP36vectie14moondesk_2dweb6bridge6number(360);
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "round", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$4, 360, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "max", [360, _p$5])])]);
  };
  v_chat_column.val = _p$3;
  const _p$4 = (v_surface, arg_1) => {
    const v_on_resize = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => {
      const _p$5 = () => _M0FP36vectie14moondesk_2dweb6bridge7missing;
      return _p$5;
    });
    const v_shell = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_navigation = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_fraction = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_controls = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_set = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_style = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_refresh = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _p$5 = () => {
      const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_surface, "isConnected"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$6)) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _tmp = v_style.val;
      const _tmp$2 = v_shell.val;
      const _p$7 = "--code-navigation-width";
      const _p$8 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_column_sizes.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_shell.val, "clientWidth"), v_navigation.val]), "navigation"))}px`;
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_tmp$2, _p$7, _p$8]);
      const _tmp$3 = v_set.val;
      const _tmp$4 = v_shell.val;
      const _p$9 = "data-resizable-columns";
      const _p$10 = "true";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_tmp$4, _p$9, _p$10]);
      const _tmp$5 = v_set.val;
      const _p$11 = "data-column-layout";
      let _tmp$6;
      const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_surface, "clientWidth"), 800, ">=");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$12)) {
        const _p$13 = "split";
        _tmp$6 = _p$13;
      } else {
        const _p$13 = "single";
        _tmp$6 = _p$13;
      }
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [v_surface, _p$11, _tmp$6]);
      const _tmp$7 = v_style.val;
      const _p$13 = "--code-chat-width";
      const _p$14 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_chat_column.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_surface, "clientWidth"), v_fraction.val]))}px`;
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [v_surface, _p$13, _p$14]);
      const _tmp$8 = v_controls.val;
      const _p$15 = (v_control) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_control, "refresh", []);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "forEach", [_p$15]);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_on_resize, []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    v_refresh.val = _p$5;
    const _p$6 = ".code-main";
    v_shell.val = _M0FP36vectie14moondesk_2dweb6bridge4call(v_surface, "closest", [_p$6]);
    const _p$7 = ".code-workbench";
    const v_workbench = _M0FP36vectie14moondesk_2dweb6bridge4call(v_surface, "querySelector", [_p$7]);
    const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_shell.val);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$8, () => {
      const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_workbench);
      return _p$9;
    }))) {
      return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    }
    const v_doc = _M0FP36vectie14moondesk_2dweb6bridge3get(v_surface, "ownerDocument");
    const v_win = _M0FP36vectie14moondesk_2dweb6bridge3get(v_doc, "defaultView");
    const v_saved = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
      v_saved.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_win, "localStorage"), "getItem", [v_storage_key.val])]);
      v_saved.val;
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
    v_navigation.val = _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), "isFinite", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_saved.val, "navigation")])) ? _M0FP36vectie14moondesk_2dweb6bridge3get(v_saved.val, "navigation") : 240;
    v_fraction.val = _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), "isFinite", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_saved.val, "fraction")])) ? _M0FP36vectie14moondesk_2dweb6bridge3get(v_saved.val, "fraction") : 0.49;
    v_controls.val = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const _p$9 = (v_el, v_name, v_value) => {
      const _p$10 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(v_el, "getAttribute", [v_name]), v_value);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$10)) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_el, "setAttribute", [v_name, v_value]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    v_set.val = _p$9;
    const _p$10 = (v_el, v_name, v_value) => {
      const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_el, "style"), "getPropertyValue", [v_name]), v_value);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$11)) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_el, "style"), "setProperty", [v_name, v_value]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    v_style.val = _p$10;
    const _p$11 = () => {
      const _bind$2 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_win, "localStorage"), "setItem", [v_storage_key.val, _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "navigation", _1: v_navigation.val }, { _0: "fraction", _1: v_fraction.val }], 2))])]);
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
    const v_persist = _p$11;
    const _p$12 = ".mooncode-chat-surface";
    const v_chat = _M0FP36vectie14moondesk_2dweb6bridge4call(v_workbench, "querySelector", [_p$12]);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_chat)) {
      const _p$13 = "code-chat-pane";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_chat, "id", _p$13);
    }
    const _tmp = v_controls.val;
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "createColumnResizeControl");
    const _p$13 = "navigation";
    const _tmp$3 = { _0: "id", _1: _p$13 };
    const _p$14 = "Resize conversation list";
    const _tmp$4 = { _0: "label", _1: _p$14 };
    const _p$15 = "code-chat-navigation";
    const _tmp$5 = { _0: "controls", _1: _p$15 };
    const _p$16 = () => _M0FP36vectie14moondesk_2dweb6bridge4list([180, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_column_sizes.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_shell.val, "clientWidth")]), "navMax")]);
    const _tmp$6 = { _0: "bounds", _1: _p$16 };
    const _p$17 = () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_column_sizes.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_shell.val, "clientWidth"), v_navigation.val]), "navigation");
    const _tmp$7 = { _0: "value", _1: _p$17 };
    const _p$18 = (v_value) => {
      v_navigation.val = v_value;
      v_navigation.val;
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_refresh.val, []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$8 = { _0: "change", _1: _p$18 };
    const _p$19 = () => {
      v_navigation.val = 240;
      v_navigation.val;
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_refresh.val, []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$9 = { _0: "reset", _1: _p$19 };
    const _tmp$10 = { _0: "persist", _1: v_persist };
    const _p$20 = () => {
      const _tmp$11 = v_shell.val;
      const _p$21 = ".mooncode-rail";
      const v_rect = _M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "querySelector", [_p$21]), "getBoundingClientRect", []);
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_shell.val, "dataset"), "navigation");
      const _p$22 = "open";
      const _p$23 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$12, _p$22);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$23, () => {
        const _p$24 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_win, "innerWidth"), 1100, ">=");
        return _p$24;
      }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "height")))) {
        return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "x", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "right") }, { _0: "top", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "top") }, { _0: "height", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "height") }], 3));
      } else {
        return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      }
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "push", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [v_doc, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, { _0: "rect", _1: _p$20 }], 9))])]);
    const _tmp$11 = v_controls.val;
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "createColumnResizeControl");
    const _p$21 = "chat";
    const _tmp$13 = { _0: "id", _1: _p$21 };
    const _p$22 = "Resize chat and work panels";
    const _tmp$14 = { _0: "label", _1: _p$22 };
    const _p$23 = "code-chat-pane code-workbench-panel";
    const _tmp$15 = { _0: "controls", _1: _p$23 };
    const _p$24 = () => {
      const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
      const _p$25 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_surface, "clientWidth")) - _M0FP36vectie14moondesk_2dweb6bridge6number(360);
      return _M0FP36vectie14moondesk_2dweb6bridge4list([360, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "max", [360, _p$25])]);
    };
    const _tmp$16 = { _0: "bounds", _1: _p$24 };
    const _p$25 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_chat_column.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_surface, "clientWidth"), v_fraction.val]);
    const _tmp$17 = { _0: "value", _1: _p$25 };
    const _p$26 = (v_value) => {
      const _p$27 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_value) / _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_surface, "clientWidth"));
      v_fraction.val = _p$27;
      v_fraction.val;
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_refresh.val, []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$18 = { _0: "change", _1: _p$26 };
    const _p$27 = () => {
      v_fraction.val = 0.49;
      v_fraction.val;
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_refresh.val, []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$19 = { _0: "reset", _1: _p$27 };
    const _tmp$20 = { _0: "persist", _1: v_persist };
    const _p$28 = () => {
      const v_rect = _M0FP36vectie14moondesk_2dweb6bridge10method__if(v_chat, "getBoundingClientRect", []);
      const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_surface, "dataset"), "workbenchFocus");
      const _p$29 = "split";
      const _p$30 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$21, _p$29);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$30, () => {
        const _p$31 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_surface, "clientWidth"), 800, ">=");
        return _p$31;
      }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "height")))) {
        return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "x", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "right") }, { _0: "top", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "top") }, { _0: "height", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_rect, "height") }], 3));
      } else {
        return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      }
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "push", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [v_doc, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, _tmp$14, _tmp$15, _tmp$16, _tmp$17, _tmp$18, _tmp$19, _tmp$20, { _0: "rect", _1: _p$28 }], 9))])]);
    const v_observer = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge3get(v_win, "ResizeObserver"), [v_refresh.val]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_observer, "observe", [v_shell.val]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_observer, "observe", [v_surface]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_refresh.val, []);
    const _tmp$21 = { _0: "refresh", _1: v_refresh.val };
    const _p$29 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_observer, "disconnect", []);
      const _tmp$22 = v_controls.val;
      const _p$30 = (v_control) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_control, "dispose", []);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$22, "forEach", [_p$30]);
      const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_shell.val, "style");
      const _p$31 = "--code-navigation-width";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$23, "removeProperty", [_p$31]);
      const _tmp$24 = v_shell.val;
      const _p$32 = "data-resizable-columns";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$24, "removeAttribute", [_p$32]);
      const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_surface, "style");
      const _p$33 = "--code-chat-width";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$25, "removeProperty", [_p$33]);
      const _p$34 = "data-column-layout";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_surface, "removeAttribute", [_p$34]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$21, { _0: "dispose", _1: _p$29 }], 2));
  };
  v_create_workbench_resizing.val = _p$4;
  const _p$5 = (v_value, v_min, v_max) => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "max", [v_min, _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "min", [v_max, v_value])]);
  v_clamp.val = _p$5;
  const _p$6 = "moondesk.code-columns";
  v_storage_key.val = _p$6;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "columnSizes", _1: v_column_sizes.val }, { _0: "chatColumn", _1: v_chat_column.val }, { _0: "createWorkbenchResizing", _1: v_create_workbench_resizing.val }], 3));
}

const deskModule = _M0FP36vectie14moondesk_2dweb27code__workbench__resize__js10initialize({"createColumnResizeControl": deskImport0["createColumnResizeControl"]});
export const columnSizes = deskModule["columnSizes"];
export const chatColumn = deskModule["chatColumn"];
export const createWorkbenchResizing = deskModule["createWorkbenchResizing"];
