// Generated from ui/desk-web/work_continuity_probes_mjs/module.mbt by scripts/build-web.mbtx
export function probe0(...args) {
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
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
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
function _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize(_bindings) {
  const _p = (v_n) => {
    const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$2;
  };
  const v_probe0 = _p;
  const _p$2 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "inert");
  const v_probe1 = _p$2;
  const _p$3 = (v_n) => {
    const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_n, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "activeElement"));
    return _p$4;
  };
  const v_probe2 = _p$3;
  const _p$4 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "isConnected");
  const v_probe3 = _p$4;
  const _p$5 = () => {
    const v_pending = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
    const v_request = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame");
    const v_cancel = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame");
    const v_id = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$6 = (v_fn) => {
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_id.val) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
      v_id.val = _p$7;
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "set", [v_id.val, v_fn]);
      return v_id.val;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "requestAnimationFrame", _p$6);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$7 = (v_key) => {
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "delete", [v_key]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_cancel, "call", [_M0FP36vectie14moondesk_2dweb6bridge6global("window"), v_key]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "cancelAnimationFrame", _p$7);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$8 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", v_request);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame", v_cancel);
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "hidden");
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
      const _p$9 = "visibilitychange";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$9])]);
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "values", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$2) {
          const item_736 = _bind$3[_];
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", [item_736]);
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames");
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "restoreFrames", _p$8);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe4 = _p$5;
  const _p$6 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$7 = "hidden";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "defineProperty", [_tmp$2, _p$7, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "configurable", _1: true }, { _0: "value", _1: true }], 2))]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$8 = "visibilitychange";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$8])]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "querySelector", [_p$9]), "click", []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe5 = _p$6;
  const _p$7 = (arg_0) => {
    const v_mode = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "0");
    const v_activity = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "1");
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$8 = "activity";
    const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "get", [_p$8]), v_activity);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$9, () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".title-bar [aria-current=\"page\"]";
      const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]), "dataset"), "testid"), v_mode);
      return _p$11;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".moonstem-preview canvas";
      const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]));
      return _p$11;
    });
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$9]), "focus", []);
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_button) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_button, "click", []);
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$11 = "[data-testid=\"source-editor-input\"]";
    const v_editor = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$11]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$12 = "activity";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "get", [_p$12]);
    const _p$13 = "code";
    const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$13);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$14, () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionStart"), 15);
      return _p$15;
    }), () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionEnd"), 23);
      return _p$15;
    }), () => {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$15 = ".moonstem-preview canvas";
      const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "querySelector", [_p$15]), "width"), 0, ">");
      return _p$16;
    });
  };
  const v_probe9 = _p$10;
  const _p$11 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames", []);
  const v_probe10 = _p$11;
  const _p$12 = (v_n) => {
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "setSelectionRange", [15, 23]);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$13 = "select";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$13, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }], 1))])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe11 = _p$12;
  const _p$13 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$14 = (v_k) => {
      const _p$15 = "position:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$15]), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "start"), 15);
        return _p$16;
      }), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "end"), 23);
        return _p$16;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$14]);
  };
  const v_probe12 = _p$13;
  const _p$14 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$15 = "[data-testid=source-editor-input]";
    const v_n = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$15]);
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionStart"), 15);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$16, () => {
      const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionEnd"), 23);
      return _p$17;
    });
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge6global("innerWidth"), 390);
    return _p$16;
  };
  const v_probe14 = _p$15;
  const _p$16 = (v_n) => {
    const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$18 = ".work-document-preview";
    const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "scrollHeight"), 2500, ">");
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3put(v_n, "scrollTop", 1533);
  const v_probe17 = _p$18;
  const _p$19 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$20 = (v_k) => {
      const _p$21 = "moondesk.reading:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "startsWith", [_p$21]), () => {
        const _p$22 = "reading.md";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$22]);
      }), () => {
        const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "top"), 1533);
        return _p$22;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$20]);
  };
  const v_probe18 = _p$19;
  const _p$20 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$21 = ".work-document-preview";
    const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$21]), "scrollTop"), 1533);
    return _p$22;
  };
  const v_probe19 = _p$20;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }], 20));
}

return _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize({})["probe0"](...args);
}
export function probe1(...args) {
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
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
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
function _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize(_bindings) {
  const _p = (v_n) => {
    const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$2;
  };
  const v_probe0 = _p;
  const _p$2 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "inert");
  const v_probe1 = _p$2;
  const _p$3 = (v_n) => {
    const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_n, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "activeElement"));
    return _p$4;
  };
  const v_probe2 = _p$3;
  const _p$4 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "isConnected");
  const v_probe3 = _p$4;
  const _p$5 = () => {
    const v_pending = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
    const v_request = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame");
    const v_cancel = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame");
    const v_id = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$6 = (v_fn) => {
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_id.val) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
      v_id.val = _p$7;
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "set", [v_id.val, v_fn]);
      return v_id.val;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "requestAnimationFrame", _p$6);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$7 = (v_key) => {
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "delete", [v_key]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_cancel, "call", [_M0FP36vectie14moondesk_2dweb6bridge6global("window"), v_key]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "cancelAnimationFrame", _p$7);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$8 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", v_request);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame", v_cancel);
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "hidden");
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
      const _p$9 = "visibilitychange";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$9])]);
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "values", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$2) {
          const item_736 = _bind$3[_];
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", [item_736]);
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames");
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "restoreFrames", _p$8);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe4 = _p$5;
  const _p$6 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$7 = "hidden";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "defineProperty", [_tmp$2, _p$7, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "configurable", _1: true }, { _0: "value", _1: true }], 2))]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$8 = "visibilitychange";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$8])]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "querySelector", [_p$9]), "click", []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe5 = _p$6;
  const _p$7 = (arg_0) => {
    const v_mode = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "0");
    const v_activity = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "1");
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$8 = "activity";
    const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "get", [_p$8]), v_activity);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$9, () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".title-bar [aria-current=\"page\"]";
      const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]), "dataset"), "testid"), v_mode);
      return _p$11;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".moonstem-preview canvas";
      const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]));
      return _p$11;
    });
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$9]), "focus", []);
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_button) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_button, "click", []);
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$11 = "[data-testid=\"source-editor-input\"]";
    const v_editor = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$11]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$12 = "activity";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "get", [_p$12]);
    const _p$13 = "code";
    const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$13);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$14, () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionStart"), 15);
      return _p$15;
    }), () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionEnd"), 23);
      return _p$15;
    }), () => {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$15 = ".moonstem-preview canvas";
      const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "querySelector", [_p$15]), "width"), 0, ">");
      return _p$16;
    });
  };
  const v_probe9 = _p$10;
  const _p$11 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames", []);
  const v_probe10 = _p$11;
  const _p$12 = (v_n) => {
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "setSelectionRange", [15, 23]);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$13 = "select";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$13, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }], 1))])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe11 = _p$12;
  const _p$13 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$14 = (v_k) => {
      const _p$15 = "position:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$15]), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "start"), 15);
        return _p$16;
      }), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "end"), 23);
        return _p$16;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$14]);
  };
  const v_probe12 = _p$13;
  const _p$14 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$15 = "[data-testid=source-editor-input]";
    const v_n = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$15]);
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionStart"), 15);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$16, () => {
      const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionEnd"), 23);
      return _p$17;
    });
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge6global("innerWidth"), 390);
    return _p$16;
  };
  const v_probe14 = _p$15;
  const _p$16 = (v_n) => {
    const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$18 = ".work-document-preview";
    const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "scrollHeight"), 2500, ">");
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3put(v_n, "scrollTop", 1533);
  const v_probe17 = _p$18;
  const _p$19 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$20 = (v_k) => {
      const _p$21 = "moondesk.reading:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "startsWith", [_p$21]), () => {
        const _p$22 = "reading.md";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$22]);
      }), () => {
        const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "top"), 1533);
        return _p$22;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$20]);
  };
  const v_probe18 = _p$19;
  const _p$20 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$21 = ".work-document-preview";
    const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$21]), "scrollTop"), 1533);
    return _p$22;
  };
  const v_probe19 = _p$20;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }], 20));
}

return _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize({})["probe1"](...args);
}
export function probe2(...args) {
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
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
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
function _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize(_bindings) {
  const _p = (v_n) => {
    const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$2;
  };
  const v_probe0 = _p;
  const _p$2 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "inert");
  const v_probe1 = _p$2;
  const _p$3 = (v_n) => {
    const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_n, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "activeElement"));
    return _p$4;
  };
  const v_probe2 = _p$3;
  const _p$4 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "isConnected");
  const v_probe3 = _p$4;
  const _p$5 = () => {
    const v_pending = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
    const v_request = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame");
    const v_cancel = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame");
    const v_id = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$6 = (v_fn) => {
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_id.val) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
      v_id.val = _p$7;
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "set", [v_id.val, v_fn]);
      return v_id.val;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "requestAnimationFrame", _p$6);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$7 = (v_key) => {
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "delete", [v_key]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_cancel, "call", [_M0FP36vectie14moondesk_2dweb6bridge6global("window"), v_key]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "cancelAnimationFrame", _p$7);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$8 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", v_request);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame", v_cancel);
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "hidden");
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
      const _p$9 = "visibilitychange";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$9])]);
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "values", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$2) {
          const item_736 = _bind$3[_];
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", [item_736]);
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames");
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "restoreFrames", _p$8);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe4 = _p$5;
  const _p$6 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$7 = "hidden";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "defineProperty", [_tmp$2, _p$7, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "configurable", _1: true }, { _0: "value", _1: true }], 2))]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$8 = "visibilitychange";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$8])]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "querySelector", [_p$9]), "click", []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe5 = _p$6;
  const _p$7 = (arg_0) => {
    const v_mode = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "0");
    const v_activity = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "1");
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$8 = "activity";
    const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "get", [_p$8]), v_activity);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$9, () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".title-bar [aria-current=\"page\"]";
      const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]), "dataset"), "testid"), v_mode);
      return _p$11;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".moonstem-preview canvas";
      const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]));
      return _p$11;
    });
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$9]), "focus", []);
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_button) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_button, "click", []);
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$11 = "[data-testid=\"source-editor-input\"]";
    const v_editor = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$11]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$12 = "activity";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "get", [_p$12]);
    const _p$13 = "code";
    const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$13);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$14, () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionStart"), 15);
      return _p$15;
    }), () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionEnd"), 23);
      return _p$15;
    }), () => {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$15 = ".moonstem-preview canvas";
      const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "querySelector", [_p$15]), "width"), 0, ">");
      return _p$16;
    });
  };
  const v_probe9 = _p$10;
  const _p$11 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames", []);
  const v_probe10 = _p$11;
  const _p$12 = (v_n) => {
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "setSelectionRange", [15, 23]);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$13 = "select";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$13, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }], 1))])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe11 = _p$12;
  const _p$13 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$14 = (v_k) => {
      const _p$15 = "position:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$15]), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "start"), 15);
        return _p$16;
      }), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "end"), 23);
        return _p$16;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$14]);
  };
  const v_probe12 = _p$13;
  const _p$14 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$15 = "[data-testid=source-editor-input]";
    const v_n = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$15]);
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionStart"), 15);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$16, () => {
      const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionEnd"), 23);
      return _p$17;
    });
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge6global("innerWidth"), 390);
    return _p$16;
  };
  const v_probe14 = _p$15;
  const _p$16 = (v_n) => {
    const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$18 = ".work-document-preview";
    const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "scrollHeight"), 2500, ">");
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3put(v_n, "scrollTop", 1533);
  const v_probe17 = _p$18;
  const _p$19 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$20 = (v_k) => {
      const _p$21 = "moondesk.reading:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "startsWith", [_p$21]), () => {
        const _p$22 = "reading.md";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$22]);
      }), () => {
        const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "top"), 1533);
        return _p$22;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$20]);
  };
  const v_probe18 = _p$19;
  const _p$20 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$21 = ".work-document-preview";
    const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$21]), "scrollTop"), 1533);
    return _p$22;
  };
  const v_probe19 = _p$20;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }], 20));
}

return _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize({})["probe2"](...args);
}
export function probe3(...args) {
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
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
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
function _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize(_bindings) {
  const _p = (v_n) => {
    const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$2;
  };
  const v_probe0 = _p;
  const _p$2 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "inert");
  const v_probe1 = _p$2;
  const _p$3 = (v_n) => {
    const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_n, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "activeElement"));
    return _p$4;
  };
  const v_probe2 = _p$3;
  const _p$4 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "isConnected");
  const v_probe3 = _p$4;
  const _p$5 = () => {
    const v_pending = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
    const v_request = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame");
    const v_cancel = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame");
    const v_id = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$6 = (v_fn) => {
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_id.val) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
      v_id.val = _p$7;
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "set", [v_id.val, v_fn]);
      return v_id.val;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "requestAnimationFrame", _p$6);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$7 = (v_key) => {
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "delete", [v_key]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_cancel, "call", [_M0FP36vectie14moondesk_2dweb6bridge6global("window"), v_key]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "cancelAnimationFrame", _p$7);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$8 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", v_request);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame", v_cancel);
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "hidden");
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
      const _p$9 = "visibilitychange";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$9])]);
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "values", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$2) {
          const item_736 = _bind$3[_];
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", [item_736]);
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames");
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "restoreFrames", _p$8);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe4 = _p$5;
  const _p$6 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$7 = "hidden";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "defineProperty", [_tmp$2, _p$7, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "configurable", _1: true }, { _0: "value", _1: true }], 2))]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$8 = "visibilitychange";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$8])]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "querySelector", [_p$9]), "click", []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe5 = _p$6;
  const _p$7 = (arg_0) => {
    const v_mode = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "0");
    const v_activity = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "1");
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$8 = "activity";
    const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "get", [_p$8]), v_activity);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$9, () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".title-bar [aria-current=\"page\"]";
      const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]), "dataset"), "testid"), v_mode);
      return _p$11;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".moonstem-preview canvas";
      const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]));
      return _p$11;
    });
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$9]), "focus", []);
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_button) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_button, "click", []);
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$11 = "[data-testid=\"source-editor-input\"]";
    const v_editor = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$11]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$12 = "activity";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "get", [_p$12]);
    const _p$13 = "code";
    const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$13);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$14, () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionStart"), 15);
      return _p$15;
    }), () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionEnd"), 23);
      return _p$15;
    }), () => {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$15 = ".moonstem-preview canvas";
      const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "querySelector", [_p$15]), "width"), 0, ">");
      return _p$16;
    });
  };
  const v_probe9 = _p$10;
  const _p$11 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames", []);
  const v_probe10 = _p$11;
  const _p$12 = (v_n) => {
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "setSelectionRange", [15, 23]);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$13 = "select";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$13, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }], 1))])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe11 = _p$12;
  const _p$13 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$14 = (v_k) => {
      const _p$15 = "position:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$15]), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "start"), 15);
        return _p$16;
      }), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "end"), 23);
        return _p$16;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$14]);
  };
  const v_probe12 = _p$13;
  const _p$14 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$15 = "[data-testid=source-editor-input]";
    const v_n = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$15]);
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionStart"), 15);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$16, () => {
      const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionEnd"), 23);
      return _p$17;
    });
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge6global("innerWidth"), 390);
    return _p$16;
  };
  const v_probe14 = _p$15;
  const _p$16 = (v_n) => {
    const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$18 = ".work-document-preview";
    const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "scrollHeight"), 2500, ">");
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3put(v_n, "scrollTop", 1533);
  const v_probe17 = _p$18;
  const _p$19 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$20 = (v_k) => {
      const _p$21 = "moondesk.reading:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "startsWith", [_p$21]), () => {
        const _p$22 = "reading.md";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$22]);
      }), () => {
        const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "top"), 1533);
        return _p$22;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$20]);
  };
  const v_probe18 = _p$19;
  const _p$20 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$21 = ".work-document-preview";
    const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$21]), "scrollTop"), 1533);
    return _p$22;
  };
  const v_probe19 = _p$20;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }], 20));
}

return _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize({})["probe3"](...args);
}
export function probe4(...args) {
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
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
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
function _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize(_bindings) {
  const _p = (v_n) => {
    const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$2;
  };
  const v_probe0 = _p;
  const _p$2 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "inert");
  const v_probe1 = _p$2;
  const _p$3 = (v_n) => {
    const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_n, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "activeElement"));
    return _p$4;
  };
  const v_probe2 = _p$3;
  const _p$4 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "isConnected");
  const v_probe3 = _p$4;
  const _p$5 = () => {
    const v_pending = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
    const v_request = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame");
    const v_cancel = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame");
    const v_id = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$6 = (v_fn) => {
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_id.val) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
      v_id.val = _p$7;
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "set", [v_id.val, v_fn]);
      return v_id.val;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "requestAnimationFrame", _p$6);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$7 = (v_key) => {
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "delete", [v_key]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_cancel, "call", [_M0FP36vectie14moondesk_2dweb6bridge6global("window"), v_key]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "cancelAnimationFrame", _p$7);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$8 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", v_request);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame", v_cancel);
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "hidden");
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
      const _p$9 = "visibilitychange";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$9])]);
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "values", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$2) {
          const item_736 = _bind$3[_];
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", [item_736]);
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames");
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "restoreFrames", _p$8);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe4 = _p$5;
  const _p$6 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$7 = "hidden";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "defineProperty", [_tmp$2, _p$7, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "configurable", _1: true }, { _0: "value", _1: true }], 2))]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$8 = "visibilitychange";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$8])]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "querySelector", [_p$9]), "click", []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe5 = _p$6;
  const _p$7 = (arg_0) => {
    const v_mode = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "0");
    const v_activity = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "1");
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$8 = "activity";
    const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "get", [_p$8]), v_activity);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$9, () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".title-bar [aria-current=\"page\"]";
      const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]), "dataset"), "testid"), v_mode);
      return _p$11;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".moonstem-preview canvas";
      const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]));
      return _p$11;
    });
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$9]), "focus", []);
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_button) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_button, "click", []);
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$11 = "[data-testid=\"source-editor-input\"]";
    const v_editor = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$11]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$12 = "activity";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "get", [_p$12]);
    const _p$13 = "code";
    const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$13);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$14, () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionStart"), 15);
      return _p$15;
    }), () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionEnd"), 23);
      return _p$15;
    }), () => {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$15 = ".moonstem-preview canvas";
      const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "querySelector", [_p$15]), "width"), 0, ">");
      return _p$16;
    });
  };
  const v_probe9 = _p$10;
  const _p$11 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames", []);
  const v_probe10 = _p$11;
  const _p$12 = (v_n) => {
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "setSelectionRange", [15, 23]);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$13 = "select";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$13, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }], 1))])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe11 = _p$12;
  const _p$13 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$14 = (v_k) => {
      const _p$15 = "position:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$15]), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "start"), 15);
        return _p$16;
      }), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "end"), 23);
        return _p$16;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$14]);
  };
  const v_probe12 = _p$13;
  const _p$14 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$15 = "[data-testid=source-editor-input]";
    const v_n = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$15]);
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionStart"), 15);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$16, () => {
      const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionEnd"), 23);
      return _p$17;
    });
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge6global("innerWidth"), 390);
    return _p$16;
  };
  const v_probe14 = _p$15;
  const _p$16 = (v_n) => {
    const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$18 = ".work-document-preview";
    const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "scrollHeight"), 2500, ">");
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3put(v_n, "scrollTop", 1533);
  const v_probe17 = _p$18;
  const _p$19 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$20 = (v_k) => {
      const _p$21 = "moondesk.reading:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "startsWith", [_p$21]), () => {
        const _p$22 = "reading.md";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$22]);
      }), () => {
        const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "top"), 1533);
        return _p$22;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$20]);
  };
  const v_probe18 = _p$19;
  const _p$20 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$21 = ".work-document-preview";
    const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$21]), "scrollTop"), 1533);
    return _p$22;
  };
  const v_probe19 = _p$20;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }], 20));
}

return _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize({})["probe4"](...args);
}
export function probe5(...args) {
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
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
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
function _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize(_bindings) {
  const _p = (v_n) => {
    const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$2;
  };
  const v_probe0 = _p;
  const _p$2 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "inert");
  const v_probe1 = _p$2;
  const _p$3 = (v_n) => {
    const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_n, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "activeElement"));
    return _p$4;
  };
  const v_probe2 = _p$3;
  const _p$4 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "isConnected");
  const v_probe3 = _p$4;
  const _p$5 = () => {
    const v_pending = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
    const v_request = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame");
    const v_cancel = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame");
    const v_id = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$6 = (v_fn) => {
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_id.val) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
      v_id.val = _p$7;
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "set", [v_id.val, v_fn]);
      return v_id.val;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "requestAnimationFrame", _p$6);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$7 = (v_key) => {
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "delete", [v_key]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_cancel, "call", [_M0FP36vectie14moondesk_2dweb6bridge6global("window"), v_key]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "cancelAnimationFrame", _p$7);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$8 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", v_request);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame", v_cancel);
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "hidden");
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
      const _p$9 = "visibilitychange";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$9])]);
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "values", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$2) {
          const item_736 = _bind$3[_];
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", [item_736]);
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames");
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "restoreFrames", _p$8);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe4 = _p$5;
  const _p$6 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$7 = "hidden";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "defineProperty", [_tmp$2, _p$7, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "configurable", _1: true }, { _0: "value", _1: true }], 2))]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$8 = "visibilitychange";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$8])]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "querySelector", [_p$9]), "click", []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe5 = _p$6;
  const _p$7 = (arg_0) => {
    const v_mode = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "0");
    const v_activity = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "1");
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$8 = "activity";
    const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "get", [_p$8]), v_activity);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$9, () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".title-bar [aria-current=\"page\"]";
      const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]), "dataset"), "testid"), v_mode);
      return _p$11;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".moonstem-preview canvas";
      const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]));
      return _p$11;
    });
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$9]), "focus", []);
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_button) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_button, "click", []);
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$11 = "[data-testid=\"source-editor-input\"]";
    const v_editor = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$11]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$12 = "activity";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "get", [_p$12]);
    const _p$13 = "code";
    const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$13);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$14, () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionStart"), 15);
      return _p$15;
    }), () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionEnd"), 23);
      return _p$15;
    }), () => {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$15 = ".moonstem-preview canvas";
      const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "querySelector", [_p$15]), "width"), 0, ">");
      return _p$16;
    });
  };
  const v_probe9 = _p$10;
  const _p$11 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames", []);
  const v_probe10 = _p$11;
  const _p$12 = (v_n) => {
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "setSelectionRange", [15, 23]);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$13 = "select";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$13, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }], 1))])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe11 = _p$12;
  const _p$13 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$14 = (v_k) => {
      const _p$15 = "position:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$15]), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "start"), 15);
        return _p$16;
      }), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "end"), 23);
        return _p$16;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$14]);
  };
  const v_probe12 = _p$13;
  const _p$14 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$15 = "[data-testid=source-editor-input]";
    const v_n = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$15]);
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionStart"), 15);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$16, () => {
      const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionEnd"), 23);
      return _p$17;
    });
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge6global("innerWidth"), 390);
    return _p$16;
  };
  const v_probe14 = _p$15;
  const _p$16 = (v_n) => {
    const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$18 = ".work-document-preview";
    const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "scrollHeight"), 2500, ">");
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3put(v_n, "scrollTop", 1533);
  const v_probe17 = _p$18;
  const _p$19 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$20 = (v_k) => {
      const _p$21 = "moondesk.reading:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "startsWith", [_p$21]), () => {
        const _p$22 = "reading.md";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$22]);
      }), () => {
        const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "top"), 1533);
        return _p$22;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$20]);
  };
  const v_probe18 = _p$19;
  const _p$20 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$21 = ".work-document-preview";
    const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$21]), "scrollTop"), 1533);
    return _p$22;
  };
  const v_probe19 = _p$20;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }], 20));
}

return _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize({})["probe5"](...args);
}
export function probe6(...args) {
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
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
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
function _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize(_bindings) {
  const _p = (v_n) => {
    const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$2;
  };
  const v_probe0 = _p;
  const _p$2 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "inert");
  const v_probe1 = _p$2;
  const _p$3 = (v_n) => {
    const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_n, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "activeElement"));
    return _p$4;
  };
  const v_probe2 = _p$3;
  const _p$4 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "isConnected");
  const v_probe3 = _p$4;
  const _p$5 = () => {
    const v_pending = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
    const v_request = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame");
    const v_cancel = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame");
    const v_id = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$6 = (v_fn) => {
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_id.val) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
      v_id.val = _p$7;
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "set", [v_id.val, v_fn]);
      return v_id.val;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "requestAnimationFrame", _p$6);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$7 = (v_key) => {
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "delete", [v_key]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_cancel, "call", [_M0FP36vectie14moondesk_2dweb6bridge6global("window"), v_key]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "cancelAnimationFrame", _p$7);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$8 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", v_request);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame", v_cancel);
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "hidden");
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
      const _p$9 = "visibilitychange";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$9])]);
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "values", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$2) {
          const item_736 = _bind$3[_];
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", [item_736]);
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames");
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "restoreFrames", _p$8);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe4 = _p$5;
  const _p$6 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$7 = "hidden";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "defineProperty", [_tmp$2, _p$7, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "configurable", _1: true }, { _0: "value", _1: true }], 2))]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$8 = "visibilitychange";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$8])]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "querySelector", [_p$9]), "click", []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe5 = _p$6;
  const _p$7 = (arg_0) => {
    const v_mode = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "0");
    const v_activity = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "1");
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$8 = "activity";
    const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "get", [_p$8]), v_activity);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$9, () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".title-bar [aria-current=\"page\"]";
      const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]), "dataset"), "testid"), v_mode);
      return _p$11;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".moonstem-preview canvas";
      const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]));
      return _p$11;
    });
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$9]), "focus", []);
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_button) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_button, "click", []);
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$11 = "[data-testid=\"source-editor-input\"]";
    const v_editor = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$11]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$12 = "activity";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "get", [_p$12]);
    const _p$13 = "code";
    const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$13);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$14, () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionStart"), 15);
      return _p$15;
    }), () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionEnd"), 23);
      return _p$15;
    }), () => {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$15 = ".moonstem-preview canvas";
      const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "querySelector", [_p$15]), "width"), 0, ">");
      return _p$16;
    });
  };
  const v_probe9 = _p$10;
  const _p$11 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames", []);
  const v_probe10 = _p$11;
  const _p$12 = (v_n) => {
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "setSelectionRange", [15, 23]);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$13 = "select";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$13, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }], 1))])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe11 = _p$12;
  const _p$13 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$14 = (v_k) => {
      const _p$15 = "position:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$15]), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "start"), 15);
        return _p$16;
      }), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "end"), 23);
        return _p$16;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$14]);
  };
  const v_probe12 = _p$13;
  const _p$14 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$15 = "[data-testid=source-editor-input]";
    const v_n = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$15]);
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionStart"), 15);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$16, () => {
      const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionEnd"), 23);
      return _p$17;
    });
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge6global("innerWidth"), 390);
    return _p$16;
  };
  const v_probe14 = _p$15;
  const _p$16 = (v_n) => {
    const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$18 = ".work-document-preview";
    const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "scrollHeight"), 2500, ">");
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3put(v_n, "scrollTop", 1533);
  const v_probe17 = _p$18;
  const _p$19 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$20 = (v_k) => {
      const _p$21 = "moondesk.reading:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "startsWith", [_p$21]), () => {
        const _p$22 = "reading.md";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$22]);
      }), () => {
        const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "top"), 1533);
        return _p$22;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$20]);
  };
  const v_probe18 = _p$19;
  const _p$20 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$21 = ".work-document-preview";
    const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$21]), "scrollTop"), 1533);
    return _p$22;
  };
  const v_probe19 = _p$20;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }], 20));
}

return _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize({})["probe6"](...args);
}
export function probe7(...args) {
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
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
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
function _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize(_bindings) {
  const _p = (v_n) => {
    const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$2;
  };
  const v_probe0 = _p;
  const _p$2 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "inert");
  const v_probe1 = _p$2;
  const _p$3 = (v_n) => {
    const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_n, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "activeElement"));
    return _p$4;
  };
  const v_probe2 = _p$3;
  const _p$4 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "isConnected");
  const v_probe3 = _p$4;
  const _p$5 = () => {
    const v_pending = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
    const v_request = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame");
    const v_cancel = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame");
    const v_id = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$6 = (v_fn) => {
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_id.val) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
      v_id.val = _p$7;
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "set", [v_id.val, v_fn]);
      return v_id.val;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "requestAnimationFrame", _p$6);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$7 = (v_key) => {
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "delete", [v_key]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_cancel, "call", [_M0FP36vectie14moondesk_2dweb6bridge6global("window"), v_key]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "cancelAnimationFrame", _p$7);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$8 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", v_request);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame", v_cancel);
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "hidden");
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
      const _p$9 = "visibilitychange";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$9])]);
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "values", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$2) {
          const item_736 = _bind$3[_];
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", [item_736]);
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames");
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "restoreFrames", _p$8);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe4 = _p$5;
  const _p$6 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$7 = "hidden";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "defineProperty", [_tmp$2, _p$7, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "configurable", _1: true }, { _0: "value", _1: true }], 2))]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$8 = "visibilitychange";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$8])]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "querySelector", [_p$9]), "click", []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe5 = _p$6;
  const _p$7 = (arg_0) => {
    const v_mode = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "0");
    const v_activity = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "1");
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$8 = "activity";
    const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "get", [_p$8]), v_activity);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$9, () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".title-bar [aria-current=\"page\"]";
      const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]), "dataset"), "testid"), v_mode);
      return _p$11;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".moonstem-preview canvas";
      const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]));
      return _p$11;
    });
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$9]), "focus", []);
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_button) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_button, "click", []);
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$11 = "[data-testid=\"source-editor-input\"]";
    const v_editor = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$11]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$12 = "activity";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "get", [_p$12]);
    const _p$13 = "code";
    const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$13);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$14, () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionStart"), 15);
      return _p$15;
    }), () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionEnd"), 23);
      return _p$15;
    }), () => {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$15 = ".moonstem-preview canvas";
      const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "querySelector", [_p$15]), "width"), 0, ">");
      return _p$16;
    });
  };
  const v_probe9 = _p$10;
  const _p$11 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames", []);
  const v_probe10 = _p$11;
  const _p$12 = (v_n) => {
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "setSelectionRange", [15, 23]);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$13 = "select";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$13, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }], 1))])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe11 = _p$12;
  const _p$13 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$14 = (v_k) => {
      const _p$15 = "position:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$15]), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "start"), 15);
        return _p$16;
      }), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "end"), 23);
        return _p$16;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$14]);
  };
  const v_probe12 = _p$13;
  const _p$14 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$15 = "[data-testid=source-editor-input]";
    const v_n = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$15]);
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionStart"), 15);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$16, () => {
      const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionEnd"), 23);
      return _p$17;
    });
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge6global("innerWidth"), 390);
    return _p$16;
  };
  const v_probe14 = _p$15;
  const _p$16 = (v_n) => {
    const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$18 = ".work-document-preview";
    const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "scrollHeight"), 2500, ">");
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3put(v_n, "scrollTop", 1533);
  const v_probe17 = _p$18;
  const _p$19 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$20 = (v_k) => {
      const _p$21 = "moondesk.reading:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "startsWith", [_p$21]), () => {
        const _p$22 = "reading.md";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$22]);
      }), () => {
        const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "top"), 1533);
        return _p$22;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$20]);
  };
  const v_probe18 = _p$19;
  const _p$20 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$21 = ".work-document-preview";
    const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$21]), "scrollTop"), 1533);
    return _p$22;
  };
  const v_probe19 = _p$20;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }], 20));
}

return _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize({})["probe7"](...args);
}
export function probe8(...args) {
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
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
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
function _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize(_bindings) {
  const _p = (v_n) => {
    const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$2;
  };
  const v_probe0 = _p;
  const _p$2 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "inert");
  const v_probe1 = _p$2;
  const _p$3 = (v_n) => {
    const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_n, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "activeElement"));
    return _p$4;
  };
  const v_probe2 = _p$3;
  const _p$4 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "isConnected");
  const v_probe3 = _p$4;
  const _p$5 = () => {
    const v_pending = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
    const v_request = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame");
    const v_cancel = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame");
    const v_id = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$6 = (v_fn) => {
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_id.val) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
      v_id.val = _p$7;
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "set", [v_id.val, v_fn]);
      return v_id.val;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "requestAnimationFrame", _p$6);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$7 = (v_key) => {
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "delete", [v_key]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_cancel, "call", [_M0FP36vectie14moondesk_2dweb6bridge6global("window"), v_key]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "cancelAnimationFrame", _p$7);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$8 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", v_request);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame", v_cancel);
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "hidden");
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
      const _p$9 = "visibilitychange";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$9])]);
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "values", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$2) {
          const item_736 = _bind$3[_];
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", [item_736]);
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames");
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "restoreFrames", _p$8);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe4 = _p$5;
  const _p$6 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$7 = "hidden";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "defineProperty", [_tmp$2, _p$7, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "configurable", _1: true }, { _0: "value", _1: true }], 2))]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$8 = "visibilitychange";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$8])]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "querySelector", [_p$9]), "click", []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe5 = _p$6;
  const _p$7 = (arg_0) => {
    const v_mode = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "0");
    const v_activity = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "1");
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$8 = "activity";
    const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "get", [_p$8]), v_activity);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$9, () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".title-bar [aria-current=\"page\"]";
      const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]), "dataset"), "testid"), v_mode);
      return _p$11;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".moonstem-preview canvas";
      const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]));
      return _p$11;
    });
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$9]), "focus", []);
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_button) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_button, "click", []);
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$11 = "[data-testid=\"source-editor-input\"]";
    const v_editor = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$11]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$12 = "activity";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "get", [_p$12]);
    const _p$13 = "code";
    const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$13);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$14, () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionStart"), 15);
      return _p$15;
    }), () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionEnd"), 23);
      return _p$15;
    }), () => {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$15 = ".moonstem-preview canvas";
      const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "querySelector", [_p$15]), "width"), 0, ">");
      return _p$16;
    });
  };
  const v_probe9 = _p$10;
  const _p$11 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames", []);
  const v_probe10 = _p$11;
  const _p$12 = (v_n) => {
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "setSelectionRange", [15, 23]);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$13 = "select";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$13, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }], 1))])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe11 = _p$12;
  const _p$13 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$14 = (v_k) => {
      const _p$15 = "position:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$15]), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "start"), 15);
        return _p$16;
      }), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "end"), 23);
        return _p$16;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$14]);
  };
  const v_probe12 = _p$13;
  const _p$14 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$15 = "[data-testid=source-editor-input]";
    const v_n = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$15]);
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionStart"), 15);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$16, () => {
      const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionEnd"), 23);
      return _p$17;
    });
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge6global("innerWidth"), 390);
    return _p$16;
  };
  const v_probe14 = _p$15;
  const _p$16 = (v_n) => {
    const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$18 = ".work-document-preview";
    const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "scrollHeight"), 2500, ">");
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3put(v_n, "scrollTop", 1533);
  const v_probe17 = _p$18;
  const _p$19 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$20 = (v_k) => {
      const _p$21 = "moondesk.reading:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "startsWith", [_p$21]), () => {
        const _p$22 = "reading.md";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$22]);
      }), () => {
        const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "top"), 1533);
        return _p$22;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$20]);
  };
  const v_probe18 = _p$19;
  const _p$20 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$21 = ".work-document-preview";
    const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$21]), "scrollTop"), 1533);
    return _p$22;
  };
  const v_probe19 = _p$20;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }], 20));
}

return _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize({})["probe8"](...args);
}
export function probe9(...args) {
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
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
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
function _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize(_bindings) {
  const _p = (v_n) => {
    const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$2;
  };
  const v_probe0 = _p;
  const _p$2 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "inert");
  const v_probe1 = _p$2;
  const _p$3 = (v_n) => {
    const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_n, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "activeElement"));
    return _p$4;
  };
  const v_probe2 = _p$3;
  const _p$4 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "isConnected");
  const v_probe3 = _p$4;
  const _p$5 = () => {
    const v_pending = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
    const v_request = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame");
    const v_cancel = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame");
    const v_id = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$6 = (v_fn) => {
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_id.val) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
      v_id.val = _p$7;
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "set", [v_id.val, v_fn]);
      return v_id.val;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "requestAnimationFrame", _p$6);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$7 = (v_key) => {
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "delete", [v_key]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_cancel, "call", [_M0FP36vectie14moondesk_2dweb6bridge6global("window"), v_key]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "cancelAnimationFrame", _p$7);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$8 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", v_request);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame", v_cancel);
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "hidden");
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
      const _p$9 = "visibilitychange";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$9])]);
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "values", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$2) {
          const item_736 = _bind$3[_];
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", [item_736]);
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames");
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "restoreFrames", _p$8);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe4 = _p$5;
  const _p$6 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$7 = "hidden";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "defineProperty", [_tmp$2, _p$7, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "configurable", _1: true }, { _0: "value", _1: true }], 2))]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$8 = "visibilitychange";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$8])]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "querySelector", [_p$9]), "click", []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe5 = _p$6;
  const _p$7 = (arg_0) => {
    const v_mode = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "0");
    const v_activity = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "1");
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$8 = "activity";
    const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "get", [_p$8]), v_activity);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$9, () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".title-bar [aria-current=\"page\"]";
      const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]), "dataset"), "testid"), v_mode);
      return _p$11;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".moonstem-preview canvas";
      const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]));
      return _p$11;
    });
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$9]), "focus", []);
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_button) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_button, "click", []);
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$11 = "[data-testid=\"source-editor-input\"]";
    const v_editor = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$11]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$12 = "activity";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "get", [_p$12]);
    const _p$13 = "code";
    const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$13);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$14, () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionStart"), 15);
      return _p$15;
    }), () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionEnd"), 23);
      return _p$15;
    }), () => {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$15 = ".moonstem-preview canvas";
      const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "querySelector", [_p$15]), "width"), 0, ">");
      return _p$16;
    });
  };
  const v_probe9 = _p$10;
  const _p$11 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames", []);
  const v_probe10 = _p$11;
  const _p$12 = (v_n) => {
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "setSelectionRange", [15, 23]);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$13 = "select";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$13, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }], 1))])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe11 = _p$12;
  const _p$13 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$14 = (v_k) => {
      const _p$15 = "position:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$15]), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "start"), 15);
        return _p$16;
      }), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "end"), 23);
        return _p$16;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$14]);
  };
  const v_probe12 = _p$13;
  const _p$14 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$15 = "[data-testid=source-editor-input]";
    const v_n = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$15]);
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionStart"), 15);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$16, () => {
      const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionEnd"), 23);
      return _p$17;
    });
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge6global("innerWidth"), 390);
    return _p$16;
  };
  const v_probe14 = _p$15;
  const _p$16 = (v_n) => {
    const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$18 = ".work-document-preview";
    const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "scrollHeight"), 2500, ">");
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3put(v_n, "scrollTop", 1533);
  const v_probe17 = _p$18;
  const _p$19 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$20 = (v_k) => {
      const _p$21 = "moondesk.reading:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "startsWith", [_p$21]), () => {
        const _p$22 = "reading.md";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$22]);
      }), () => {
        const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "top"), 1533);
        return _p$22;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$20]);
  };
  const v_probe18 = _p$19;
  const _p$20 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$21 = ".work-document-preview";
    const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$21]), "scrollTop"), 1533);
    return _p$22;
  };
  const v_probe19 = _p$20;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }], 20));
}

return _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize({})["probe9"](...args);
}
export function probe10(...args) {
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
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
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
function _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize(_bindings) {
  const _p = (v_n) => {
    const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$2;
  };
  const v_probe0 = _p;
  const _p$2 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "inert");
  const v_probe1 = _p$2;
  const _p$3 = (v_n) => {
    const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_n, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "activeElement"));
    return _p$4;
  };
  const v_probe2 = _p$3;
  const _p$4 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "isConnected");
  const v_probe3 = _p$4;
  const _p$5 = () => {
    const v_pending = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
    const v_request = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame");
    const v_cancel = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame");
    const v_id = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$6 = (v_fn) => {
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_id.val) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
      v_id.val = _p$7;
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "set", [v_id.val, v_fn]);
      return v_id.val;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "requestAnimationFrame", _p$6);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$7 = (v_key) => {
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "delete", [v_key]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_cancel, "call", [_M0FP36vectie14moondesk_2dweb6bridge6global("window"), v_key]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "cancelAnimationFrame", _p$7);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$8 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", v_request);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame", v_cancel);
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "hidden");
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
      const _p$9 = "visibilitychange";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$9])]);
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "values", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$2) {
          const item_736 = _bind$3[_];
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", [item_736]);
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames");
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "restoreFrames", _p$8);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe4 = _p$5;
  const _p$6 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$7 = "hidden";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "defineProperty", [_tmp$2, _p$7, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "configurable", _1: true }, { _0: "value", _1: true }], 2))]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$8 = "visibilitychange";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$8])]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "querySelector", [_p$9]), "click", []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe5 = _p$6;
  const _p$7 = (arg_0) => {
    const v_mode = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "0");
    const v_activity = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "1");
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$8 = "activity";
    const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "get", [_p$8]), v_activity);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$9, () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".title-bar [aria-current=\"page\"]";
      const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]), "dataset"), "testid"), v_mode);
      return _p$11;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".moonstem-preview canvas";
      const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]));
      return _p$11;
    });
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$9]), "focus", []);
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_button) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_button, "click", []);
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$11 = "[data-testid=\"source-editor-input\"]";
    const v_editor = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$11]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$12 = "activity";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "get", [_p$12]);
    const _p$13 = "code";
    const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$13);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$14, () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionStart"), 15);
      return _p$15;
    }), () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionEnd"), 23);
      return _p$15;
    }), () => {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$15 = ".moonstem-preview canvas";
      const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "querySelector", [_p$15]), "width"), 0, ">");
      return _p$16;
    });
  };
  const v_probe9 = _p$10;
  const _p$11 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames", []);
  const v_probe10 = _p$11;
  const _p$12 = (v_n) => {
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "setSelectionRange", [15, 23]);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$13 = "select";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$13, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }], 1))])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe11 = _p$12;
  const _p$13 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$14 = (v_k) => {
      const _p$15 = "position:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$15]), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "start"), 15);
        return _p$16;
      }), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "end"), 23);
        return _p$16;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$14]);
  };
  const v_probe12 = _p$13;
  const _p$14 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$15 = "[data-testid=source-editor-input]";
    const v_n = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$15]);
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionStart"), 15);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$16, () => {
      const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionEnd"), 23);
      return _p$17;
    });
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge6global("innerWidth"), 390);
    return _p$16;
  };
  const v_probe14 = _p$15;
  const _p$16 = (v_n) => {
    const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$18 = ".work-document-preview";
    const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "scrollHeight"), 2500, ">");
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3put(v_n, "scrollTop", 1533);
  const v_probe17 = _p$18;
  const _p$19 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$20 = (v_k) => {
      const _p$21 = "moondesk.reading:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "startsWith", [_p$21]), () => {
        const _p$22 = "reading.md";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$22]);
      }), () => {
        const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "top"), 1533);
        return _p$22;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$20]);
  };
  const v_probe18 = _p$19;
  const _p$20 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$21 = ".work-document-preview";
    const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$21]), "scrollTop"), 1533);
    return _p$22;
  };
  const v_probe19 = _p$20;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }], 20));
}

return _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize({})["probe10"](...args);
}
export function probe11(...args) {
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
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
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
function _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize(_bindings) {
  const _p = (v_n) => {
    const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$2;
  };
  const v_probe0 = _p;
  const _p$2 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "inert");
  const v_probe1 = _p$2;
  const _p$3 = (v_n) => {
    const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_n, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "activeElement"));
    return _p$4;
  };
  const v_probe2 = _p$3;
  const _p$4 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "isConnected");
  const v_probe3 = _p$4;
  const _p$5 = () => {
    const v_pending = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
    const v_request = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame");
    const v_cancel = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame");
    const v_id = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$6 = (v_fn) => {
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_id.val) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
      v_id.val = _p$7;
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "set", [v_id.val, v_fn]);
      return v_id.val;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "requestAnimationFrame", _p$6);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$7 = (v_key) => {
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "delete", [v_key]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_cancel, "call", [_M0FP36vectie14moondesk_2dweb6bridge6global("window"), v_key]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "cancelAnimationFrame", _p$7);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$8 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", v_request);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame", v_cancel);
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "hidden");
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
      const _p$9 = "visibilitychange";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$9])]);
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "values", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$2) {
          const item_736 = _bind$3[_];
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", [item_736]);
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames");
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "restoreFrames", _p$8);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe4 = _p$5;
  const _p$6 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$7 = "hidden";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "defineProperty", [_tmp$2, _p$7, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "configurable", _1: true }, { _0: "value", _1: true }], 2))]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$8 = "visibilitychange";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$8])]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "querySelector", [_p$9]), "click", []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe5 = _p$6;
  const _p$7 = (arg_0) => {
    const v_mode = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "0");
    const v_activity = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "1");
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$8 = "activity";
    const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "get", [_p$8]), v_activity);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$9, () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".title-bar [aria-current=\"page\"]";
      const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]), "dataset"), "testid"), v_mode);
      return _p$11;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".moonstem-preview canvas";
      const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]));
      return _p$11;
    });
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$9]), "focus", []);
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_button) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_button, "click", []);
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$11 = "[data-testid=\"source-editor-input\"]";
    const v_editor = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$11]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$12 = "activity";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "get", [_p$12]);
    const _p$13 = "code";
    const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$13);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$14, () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionStart"), 15);
      return _p$15;
    }), () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionEnd"), 23);
      return _p$15;
    }), () => {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$15 = ".moonstem-preview canvas";
      const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "querySelector", [_p$15]), "width"), 0, ">");
      return _p$16;
    });
  };
  const v_probe9 = _p$10;
  const _p$11 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames", []);
  const v_probe10 = _p$11;
  const _p$12 = (v_n) => {
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "setSelectionRange", [15, 23]);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$13 = "select";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$13, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }], 1))])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe11 = _p$12;
  const _p$13 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$14 = (v_k) => {
      const _p$15 = "position:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$15]), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "start"), 15);
        return _p$16;
      }), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "end"), 23);
        return _p$16;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$14]);
  };
  const v_probe12 = _p$13;
  const _p$14 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$15 = "[data-testid=source-editor-input]";
    const v_n = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$15]);
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionStart"), 15);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$16, () => {
      const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionEnd"), 23);
      return _p$17;
    });
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge6global("innerWidth"), 390);
    return _p$16;
  };
  const v_probe14 = _p$15;
  const _p$16 = (v_n) => {
    const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$18 = ".work-document-preview";
    const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "scrollHeight"), 2500, ">");
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3put(v_n, "scrollTop", 1533);
  const v_probe17 = _p$18;
  const _p$19 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$20 = (v_k) => {
      const _p$21 = "moondesk.reading:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "startsWith", [_p$21]), () => {
        const _p$22 = "reading.md";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$22]);
      }), () => {
        const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "top"), 1533);
        return _p$22;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$20]);
  };
  const v_probe18 = _p$19;
  const _p$20 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$21 = ".work-document-preview";
    const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$21]), "scrollTop"), 1533);
    return _p$22;
  };
  const v_probe19 = _p$20;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }], 20));
}

return _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize({})["probe11"](...args);
}
export function probe12(...args) {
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
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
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
function _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize(_bindings) {
  const _p = (v_n) => {
    const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$2;
  };
  const v_probe0 = _p;
  const _p$2 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "inert");
  const v_probe1 = _p$2;
  const _p$3 = (v_n) => {
    const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_n, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "activeElement"));
    return _p$4;
  };
  const v_probe2 = _p$3;
  const _p$4 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "isConnected");
  const v_probe3 = _p$4;
  const _p$5 = () => {
    const v_pending = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
    const v_request = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame");
    const v_cancel = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame");
    const v_id = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$6 = (v_fn) => {
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_id.val) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
      v_id.val = _p$7;
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "set", [v_id.val, v_fn]);
      return v_id.val;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "requestAnimationFrame", _p$6);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$7 = (v_key) => {
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "delete", [v_key]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_cancel, "call", [_M0FP36vectie14moondesk_2dweb6bridge6global("window"), v_key]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "cancelAnimationFrame", _p$7);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$8 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", v_request);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame", v_cancel);
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "hidden");
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
      const _p$9 = "visibilitychange";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$9])]);
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "values", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$2) {
          const item_736 = _bind$3[_];
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", [item_736]);
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames");
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "restoreFrames", _p$8);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe4 = _p$5;
  const _p$6 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$7 = "hidden";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "defineProperty", [_tmp$2, _p$7, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "configurable", _1: true }, { _0: "value", _1: true }], 2))]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$8 = "visibilitychange";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$8])]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "querySelector", [_p$9]), "click", []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe5 = _p$6;
  const _p$7 = (arg_0) => {
    const v_mode = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "0");
    const v_activity = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "1");
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$8 = "activity";
    const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "get", [_p$8]), v_activity);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$9, () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".title-bar [aria-current=\"page\"]";
      const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]), "dataset"), "testid"), v_mode);
      return _p$11;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".moonstem-preview canvas";
      const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]));
      return _p$11;
    });
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$9]), "focus", []);
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_button) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_button, "click", []);
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$11 = "[data-testid=\"source-editor-input\"]";
    const v_editor = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$11]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$12 = "activity";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "get", [_p$12]);
    const _p$13 = "code";
    const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$13);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$14, () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionStart"), 15);
      return _p$15;
    }), () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionEnd"), 23);
      return _p$15;
    }), () => {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$15 = ".moonstem-preview canvas";
      const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "querySelector", [_p$15]), "width"), 0, ">");
      return _p$16;
    });
  };
  const v_probe9 = _p$10;
  const _p$11 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames", []);
  const v_probe10 = _p$11;
  const _p$12 = (v_n) => {
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "setSelectionRange", [15, 23]);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$13 = "select";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$13, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }], 1))])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe11 = _p$12;
  const _p$13 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$14 = (v_k) => {
      const _p$15 = "position:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$15]), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "start"), 15);
        return _p$16;
      }), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "end"), 23);
        return _p$16;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$14]);
  };
  const v_probe12 = _p$13;
  const _p$14 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$15 = "[data-testid=source-editor-input]";
    const v_n = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$15]);
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionStart"), 15);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$16, () => {
      const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionEnd"), 23);
      return _p$17;
    });
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge6global("innerWidth"), 390);
    return _p$16;
  };
  const v_probe14 = _p$15;
  const _p$16 = (v_n) => {
    const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$18 = ".work-document-preview";
    const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "scrollHeight"), 2500, ">");
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3put(v_n, "scrollTop", 1533);
  const v_probe17 = _p$18;
  const _p$19 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$20 = (v_k) => {
      const _p$21 = "moondesk.reading:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "startsWith", [_p$21]), () => {
        const _p$22 = "reading.md";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$22]);
      }), () => {
        const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "top"), 1533);
        return _p$22;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$20]);
  };
  const v_probe18 = _p$19;
  const _p$20 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$21 = ".work-document-preview";
    const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$21]), "scrollTop"), 1533);
    return _p$22;
  };
  const v_probe19 = _p$20;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }], 20));
}

return _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize({})["probe12"](...args);
}
export function probe13(...args) {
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
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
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
function _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize(_bindings) {
  const _p = (v_n) => {
    const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$2;
  };
  const v_probe0 = _p;
  const _p$2 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "inert");
  const v_probe1 = _p$2;
  const _p$3 = (v_n) => {
    const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_n, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "activeElement"));
    return _p$4;
  };
  const v_probe2 = _p$3;
  const _p$4 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "isConnected");
  const v_probe3 = _p$4;
  const _p$5 = () => {
    const v_pending = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
    const v_request = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame");
    const v_cancel = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame");
    const v_id = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$6 = (v_fn) => {
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_id.val) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
      v_id.val = _p$7;
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "set", [v_id.val, v_fn]);
      return v_id.val;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "requestAnimationFrame", _p$6);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$7 = (v_key) => {
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "delete", [v_key]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_cancel, "call", [_M0FP36vectie14moondesk_2dweb6bridge6global("window"), v_key]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "cancelAnimationFrame", _p$7);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$8 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", v_request);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame", v_cancel);
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "hidden");
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
      const _p$9 = "visibilitychange";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$9])]);
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "values", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$2) {
          const item_736 = _bind$3[_];
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", [item_736]);
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames");
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "restoreFrames", _p$8);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe4 = _p$5;
  const _p$6 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$7 = "hidden";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "defineProperty", [_tmp$2, _p$7, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "configurable", _1: true }, { _0: "value", _1: true }], 2))]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$8 = "visibilitychange";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$8])]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "querySelector", [_p$9]), "click", []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe5 = _p$6;
  const _p$7 = (arg_0) => {
    const v_mode = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "0");
    const v_activity = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "1");
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$8 = "activity";
    const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "get", [_p$8]), v_activity);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$9, () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".title-bar [aria-current=\"page\"]";
      const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]), "dataset"), "testid"), v_mode);
      return _p$11;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".moonstem-preview canvas";
      const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]));
      return _p$11;
    });
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$9]), "focus", []);
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_button) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_button, "click", []);
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$11 = "[data-testid=\"source-editor-input\"]";
    const v_editor = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$11]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$12 = "activity";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "get", [_p$12]);
    const _p$13 = "code";
    const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$13);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$14, () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionStart"), 15);
      return _p$15;
    }), () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionEnd"), 23);
      return _p$15;
    }), () => {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$15 = ".moonstem-preview canvas";
      const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "querySelector", [_p$15]), "width"), 0, ">");
      return _p$16;
    });
  };
  const v_probe9 = _p$10;
  const _p$11 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames", []);
  const v_probe10 = _p$11;
  const _p$12 = (v_n) => {
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "setSelectionRange", [15, 23]);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$13 = "select";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$13, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }], 1))])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe11 = _p$12;
  const _p$13 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$14 = (v_k) => {
      const _p$15 = "position:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$15]), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "start"), 15);
        return _p$16;
      }), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "end"), 23);
        return _p$16;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$14]);
  };
  const v_probe12 = _p$13;
  const _p$14 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$15 = "[data-testid=source-editor-input]";
    const v_n = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$15]);
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionStart"), 15);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$16, () => {
      const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionEnd"), 23);
      return _p$17;
    });
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge6global("innerWidth"), 390);
    return _p$16;
  };
  const v_probe14 = _p$15;
  const _p$16 = (v_n) => {
    const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$18 = ".work-document-preview";
    const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "scrollHeight"), 2500, ">");
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3put(v_n, "scrollTop", 1533);
  const v_probe17 = _p$18;
  const _p$19 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$20 = (v_k) => {
      const _p$21 = "moondesk.reading:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "startsWith", [_p$21]), () => {
        const _p$22 = "reading.md";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$22]);
      }), () => {
        const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "top"), 1533);
        return _p$22;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$20]);
  };
  const v_probe18 = _p$19;
  const _p$20 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$21 = ".work-document-preview";
    const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$21]), "scrollTop"), 1533);
    return _p$22;
  };
  const v_probe19 = _p$20;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }], 20));
}

return _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize({})["probe13"](...args);
}
export function probe14(...args) {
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
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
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
function _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize(_bindings) {
  const _p = (v_n) => {
    const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$2;
  };
  const v_probe0 = _p;
  const _p$2 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "inert");
  const v_probe1 = _p$2;
  const _p$3 = (v_n) => {
    const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_n, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "activeElement"));
    return _p$4;
  };
  const v_probe2 = _p$3;
  const _p$4 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "isConnected");
  const v_probe3 = _p$4;
  const _p$5 = () => {
    const v_pending = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
    const v_request = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame");
    const v_cancel = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame");
    const v_id = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$6 = (v_fn) => {
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_id.val) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
      v_id.val = _p$7;
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "set", [v_id.val, v_fn]);
      return v_id.val;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "requestAnimationFrame", _p$6);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$7 = (v_key) => {
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "delete", [v_key]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_cancel, "call", [_M0FP36vectie14moondesk_2dweb6bridge6global("window"), v_key]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "cancelAnimationFrame", _p$7);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$8 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", v_request);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame", v_cancel);
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "hidden");
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
      const _p$9 = "visibilitychange";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$9])]);
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "values", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$2) {
          const item_736 = _bind$3[_];
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", [item_736]);
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames");
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "restoreFrames", _p$8);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe4 = _p$5;
  const _p$6 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$7 = "hidden";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "defineProperty", [_tmp$2, _p$7, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "configurable", _1: true }, { _0: "value", _1: true }], 2))]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$8 = "visibilitychange";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$8])]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "querySelector", [_p$9]), "click", []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe5 = _p$6;
  const _p$7 = (arg_0) => {
    const v_mode = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "0");
    const v_activity = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "1");
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$8 = "activity";
    const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "get", [_p$8]), v_activity);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$9, () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".title-bar [aria-current=\"page\"]";
      const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]), "dataset"), "testid"), v_mode);
      return _p$11;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".moonstem-preview canvas";
      const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]));
      return _p$11;
    });
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$9]), "focus", []);
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_button) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_button, "click", []);
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$11 = "[data-testid=\"source-editor-input\"]";
    const v_editor = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$11]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$12 = "activity";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "get", [_p$12]);
    const _p$13 = "code";
    const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$13);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$14, () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionStart"), 15);
      return _p$15;
    }), () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionEnd"), 23);
      return _p$15;
    }), () => {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$15 = ".moonstem-preview canvas";
      const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "querySelector", [_p$15]), "width"), 0, ">");
      return _p$16;
    });
  };
  const v_probe9 = _p$10;
  const _p$11 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames", []);
  const v_probe10 = _p$11;
  const _p$12 = (v_n) => {
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "setSelectionRange", [15, 23]);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$13 = "select";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$13, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }], 1))])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe11 = _p$12;
  const _p$13 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$14 = (v_k) => {
      const _p$15 = "position:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$15]), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "start"), 15);
        return _p$16;
      }), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "end"), 23);
        return _p$16;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$14]);
  };
  const v_probe12 = _p$13;
  const _p$14 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$15 = "[data-testid=source-editor-input]";
    const v_n = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$15]);
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionStart"), 15);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$16, () => {
      const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionEnd"), 23);
      return _p$17;
    });
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge6global("innerWidth"), 390);
    return _p$16;
  };
  const v_probe14 = _p$15;
  const _p$16 = (v_n) => {
    const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$18 = ".work-document-preview";
    const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "scrollHeight"), 2500, ">");
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3put(v_n, "scrollTop", 1533);
  const v_probe17 = _p$18;
  const _p$19 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$20 = (v_k) => {
      const _p$21 = "moondesk.reading:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "startsWith", [_p$21]), () => {
        const _p$22 = "reading.md";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$22]);
      }), () => {
        const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "top"), 1533);
        return _p$22;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$20]);
  };
  const v_probe18 = _p$19;
  const _p$20 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$21 = ".work-document-preview";
    const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$21]), "scrollTop"), 1533);
    return _p$22;
  };
  const v_probe19 = _p$20;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }], 20));
}

return _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize({})["probe14"](...args);
}
export function probe15(...args) {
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
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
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
function _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize(_bindings) {
  const _p = (v_n) => {
    const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$2;
  };
  const v_probe0 = _p;
  const _p$2 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "inert");
  const v_probe1 = _p$2;
  const _p$3 = (v_n) => {
    const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_n, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "activeElement"));
    return _p$4;
  };
  const v_probe2 = _p$3;
  const _p$4 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "isConnected");
  const v_probe3 = _p$4;
  const _p$5 = () => {
    const v_pending = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
    const v_request = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame");
    const v_cancel = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame");
    const v_id = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$6 = (v_fn) => {
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_id.val) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
      v_id.val = _p$7;
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "set", [v_id.val, v_fn]);
      return v_id.val;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "requestAnimationFrame", _p$6);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$7 = (v_key) => {
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "delete", [v_key]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_cancel, "call", [_M0FP36vectie14moondesk_2dweb6bridge6global("window"), v_key]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "cancelAnimationFrame", _p$7);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$8 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", v_request);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame", v_cancel);
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "hidden");
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
      const _p$9 = "visibilitychange";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$9])]);
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "values", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$2) {
          const item_736 = _bind$3[_];
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", [item_736]);
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames");
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "restoreFrames", _p$8);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe4 = _p$5;
  const _p$6 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$7 = "hidden";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "defineProperty", [_tmp$2, _p$7, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "configurable", _1: true }, { _0: "value", _1: true }], 2))]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$8 = "visibilitychange";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$8])]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "querySelector", [_p$9]), "click", []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe5 = _p$6;
  const _p$7 = (arg_0) => {
    const v_mode = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "0");
    const v_activity = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "1");
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$8 = "activity";
    const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "get", [_p$8]), v_activity);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$9, () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".title-bar [aria-current=\"page\"]";
      const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]), "dataset"), "testid"), v_mode);
      return _p$11;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".moonstem-preview canvas";
      const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]));
      return _p$11;
    });
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$9]), "focus", []);
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_button) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_button, "click", []);
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$11 = "[data-testid=\"source-editor-input\"]";
    const v_editor = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$11]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$12 = "activity";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "get", [_p$12]);
    const _p$13 = "code";
    const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$13);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$14, () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionStart"), 15);
      return _p$15;
    }), () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionEnd"), 23);
      return _p$15;
    }), () => {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$15 = ".moonstem-preview canvas";
      const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "querySelector", [_p$15]), "width"), 0, ">");
      return _p$16;
    });
  };
  const v_probe9 = _p$10;
  const _p$11 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames", []);
  const v_probe10 = _p$11;
  const _p$12 = (v_n) => {
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "setSelectionRange", [15, 23]);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$13 = "select";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$13, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }], 1))])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe11 = _p$12;
  const _p$13 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$14 = (v_k) => {
      const _p$15 = "position:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$15]), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "start"), 15);
        return _p$16;
      }), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "end"), 23);
        return _p$16;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$14]);
  };
  const v_probe12 = _p$13;
  const _p$14 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$15 = "[data-testid=source-editor-input]";
    const v_n = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$15]);
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionStart"), 15);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$16, () => {
      const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionEnd"), 23);
      return _p$17;
    });
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge6global("innerWidth"), 390);
    return _p$16;
  };
  const v_probe14 = _p$15;
  const _p$16 = (v_n) => {
    const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$18 = ".work-document-preview";
    const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "scrollHeight"), 2500, ">");
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3put(v_n, "scrollTop", 1533);
  const v_probe17 = _p$18;
  const _p$19 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$20 = (v_k) => {
      const _p$21 = "moondesk.reading:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "startsWith", [_p$21]), () => {
        const _p$22 = "reading.md";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$22]);
      }), () => {
        const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "top"), 1533);
        return _p$22;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$20]);
  };
  const v_probe18 = _p$19;
  const _p$20 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$21 = ".work-document-preview";
    const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$21]), "scrollTop"), 1533);
    return _p$22;
  };
  const v_probe19 = _p$20;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }], 20));
}

return _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize({})["probe15"](...args);
}
export function probe16(...args) {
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
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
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
function _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize(_bindings) {
  const _p = (v_n) => {
    const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$2;
  };
  const v_probe0 = _p;
  const _p$2 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "inert");
  const v_probe1 = _p$2;
  const _p$3 = (v_n) => {
    const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_n, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "activeElement"));
    return _p$4;
  };
  const v_probe2 = _p$3;
  const _p$4 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "isConnected");
  const v_probe3 = _p$4;
  const _p$5 = () => {
    const v_pending = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
    const v_request = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame");
    const v_cancel = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame");
    const v_id = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$6 = (v_fn) => {
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_id.val) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
      v_id.val = _p$7;
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "set", [v_id.val, v_fn]);
      return v_id.val;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "requestAnimationFrame", _p$6);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$7 = (v_key) => {
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "delete", [v_key]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_cancel, "call", [_M0FP36vectie14moondesk_2dweb6bridge6global("window"), v_key]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "cancelAnimationFrame", _p$7);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$8 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", v_request);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame", v_cancel);
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "hidden");
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
      const _p$9 = "visibilitychange";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$9])]);
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "values", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$2) {
          const item_736 = _bind$3[_];
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", [item_736]);
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames");
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "restoreFrames", _p$8);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe4 = _p$5;
  const _p$6 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$7 = "hidden";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "defineProperty", [_tmp$2, _p$7, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "configurable", _1: true }, { _0: "value", _1: true }], 2))]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$8 = "visibilitychange";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$8])]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "querySelector", [_p$9]), "click", []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe5 = _p$6;
  const _p$7 = (arg_0) => {
    const v_mode = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "0");
    const v_activity = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "1");
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$8 = "activity";
    const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "get", [_p$8]), v_activity);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$9, () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".title-bar [aria-current=\"page\"]";
      const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]), "dataset"), "testid"), v_mode);
      return _p$11;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".moonstem-preview canvas";
      const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]));
      return _p$11;
    });
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$9]), "focus", []);
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_button) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_button, "click", []);
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$11 = "[data-testid=\"source-editor-input\"]";
    const v_editor = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$11]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$12 = "activity";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "get", [_p$12]);
    const _p$13 = "code";
    const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$13);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$14, () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionStart"), 15);
      return _p$15;
    }), () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionEnd"), 23);
      return _p$15;
    }), () => {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$15 = ".moonstem-preview canvas";
      const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "querySelector", [_p$15]), "width"), 0, ">");
      return _p$16;
    });
  };
  const v_probe9 = _p$10;
  const _p$11 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames", []);
  const v_probe10 = _p$11;
  const _p$12 = (v_n) => {
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "setSelectionRange", [15, 23]);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$13 = "select";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$13, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }], 1))])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe11 = _p$12;
  const _p$13 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$14 = (v_k) => {
      const _p$15 = "position:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$15]), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "start"), 15);
        return _p$16;
      }), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "end"), 23);
        return _p$16;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$14]);
  };
  const v_probe12 = _p$13;
  const _p$14 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$15 = "[data-testid=source-editor-input]";
    const v_n = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$15]);
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionStart"), 15);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$16, () => {
      const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionEnd"), 23);
      return _p$17;
    });
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge6global("innerWidth"), 390);
    return _p$16;
  };
  const v_probe14 = _p$15;
  const _p$16 = (v_n) => {
    const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$18 = ".work-document-preview";
    const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "scrollHeight"), 2500, ">");
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3put(v_n, "scrollTop", 1533);
  const v_probe17 = _p$18;
  const _p$19 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$20 = (v_k) => {
      const _p$21 = "moondesk.reading:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "startsWith", [_p$21]), () => {
        const _p$22 = "reading.md";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$22]);
      }), () => {
        const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "top"), 1533);
        return _p$22;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$20]);
  };
  const v_probe18 = _p$19;
  const _p$20 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$21 = ".work-document-preview";
    const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$21]), "scrollTop"), 1533);
    return _p$22;
  };
  const v_probe19 = _p$20;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }], 20));
}

return _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize({})["probe16"](...args);
}
export function probe17(...args) {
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
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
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
function _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize(_bindings) {
  const _p = (v_n) => {
    const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$2;
  };
  const v_probe0 = _p;
  const _p$2 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "inert");
  const v_probe1 = _p$2;
  const _p$3 = (v_n) => {
    const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_n, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "activeElement"));
    return _p$4;
  };
  const v_probe2 = _p$3;
  const _p$4 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "isConnected");
  const v_probe3 = _p$4;
  const _p$5 = () => {
    const v_pending = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
    const v_request = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame");
    const v_cancel = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame");
    const v_id = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$6 = (v_fn) => {
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_id.val) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
      v_id.val = _p$7;
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "set", [v_id.val, v_fn]);
      return v_id.val;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "requestAnimationFrame", _p$6);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$7 = (v_key) => {
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "delete", [v_key]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_cancel, "call", [_M0FP36vectie14moondesk_2dweb6bridge6global("window"), v_key]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "cancelAnimationFrame", _p$7);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$8 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", v_request);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame", v_cancel);
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "hidden");
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
      const _p$9 = "visibilitychange";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$9])]);
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "values", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$2) {
          const item_736 = _bind$3[_];
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", [item_736]);
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames");
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "restoreFrames", _p$8);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe4 = _p$5;
  const _p$6 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$7 = "hidden";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "defineProperty", [_tmp$2, _p$7, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "configurable", _1: true }, { _0: "value", _1: true }], 2))]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$8 = "visibilitychange";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$8])]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "querySelector", [_p$9]), "click", []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe5 = _p$6;
  const _p$7 = (arg_0) => {
    const v_mode = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "0");
    const v_activity = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "1");
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$8 = "activity";
    const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "get", [_p$8]), v_activity);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$9, () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".title-bar [aria-current=\"page\"]";
      const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]), "dataset"), "testid"), v_mode);
      return _p$11;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".moonstem-preview canvas";
      const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]));
      return _p$11;
    });
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$9]), "focus", []);
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_button) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_button, "click", []);
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$11 = "[data-testid=\"source-editor-input\"]";
    const v_editor = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$11]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$12 = "activity";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "get", [_p$12]);
    const _p$13 = "code";
    const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$13);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$14, () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionStart"), 15);
      return _p$15;
    }), () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionEnd"), 23);
      return _p$15;
    }), () => {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$15 = ".moonstem-preview canvas";
      const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "querySelector", [_p$15]), "width"), 0, ">");
      return _p$16;
    });
  };
  const v_probe9 = _p$10;
  const _p$11 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames", []);
  const v_probe10 = _p$11;
  const _p$12 = (v_n) => {
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "setSelectionRange", [15, 23]);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$13 = "select";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$13, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }], 1))])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe11 = _p$12;
  const _p$13 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$14 = (v_k) => {
      const _p$15 = "position:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$15]), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "start"), 15);
        return _p$16;
      }), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "end"), 23);
        return _p$16;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$14]);
  };
  const v_probe12 = _p$13;
  const _p$14 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$15 = "[data-testid=source-editor-input]";
    const v_n = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$15]);
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionStart"), 15);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$16, () => {
      const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionEnd"), 23);
      return _p$17;
    });
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge6global("innerWidth"), 390);
    return _p$16;
  };
  const v_probe14 = _p$15;
  const _p$16 = (v_n) => {
    const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$18 = ".work-document-preview";
    const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "scrollHeight"), 2500, ">");
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3put(v_n, "scrollTop", 1533);
  const v_probe17 = _p$18;
  const _p$19 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$20 = (v_k) => {
      const _p$21 = "moondesk.reading:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "startsWith", [_p$21]), () => {
        const _p$22 = "reading.md";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$22]);
      }), () => {
        const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "top"), 1533);
        return _p$22;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$20]);
  };
  const v_probe18 = _p$19;
  const _p$20 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$21 = ".work-document-preview";
    const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$21]), "scrollTop"), 1533);
    return _p$22;
  };
  const v_probe19 = _p$20;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }], 20));
}

return _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize({})["probe17"](...args);
}
export function probe18(...args) {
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
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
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
function _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize(_bindings) {
  const _p = (v_n) => {
    const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$2;
  };
  const v_probe0 = _p;
  const _p$2 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "inert");
  const v_probe1 = _p$2;
  const _p$3 = (v_n) => {
    const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_n, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "activeElement"));
    return _p$4;
  };
  const v_probe2 = _p$3;
  const _p$4 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "isConnected");
  const v_probe3 = _p$4;
  const _p$5 = () => {
    const v_pending = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
    const v_request = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame");
    const v_cancel = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame");
    const v_id = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$6 = (v_fn) => {
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_id.val) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
      v_id.val = _p$7;
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "set", [v_id.val, v_fn]);
      return v_id.val;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "requestAnimationFrame", _p$6);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$7 = (v_key) => {
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "delete", [v_key]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_cancel, "call", [_M0FP36vectie14moondesk_2dweb6bridge6global("window"), v_key]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "cancelAnimationFrame", _p$7);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$8 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", v_request);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame", v_cancel);
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "hidden");
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
      const _p$9 = "visibilitychange";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$9])]);
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "values", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$2) {
          const item_736 = _bind$3[_];
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", [item_736]);
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames");
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "restoreFrames", _p$8);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe4 = _p$5;
  const _p$6 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$7 = "hidden";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "defineProperty", [_tmp$2, _p$7, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "configurable", _1: true }, { _0: "value", _1: true }], 2))]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$8 = "visibilitychange";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$8])]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "querySelector", [_p$9]), "click", []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe5 = _p$6;
  const _p$7 = (arg_0) => {
    const v_mode = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "0");
    const v_activity = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "1");
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$8 = "activity";
    const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "get", [_p$8]), v_activity);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$9, () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".title-bar [aria-current=\"page\"]";
      const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]), "dataset"), "testid"), v_mode);
      return _p$11;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".moonstem-preview canvas";
      const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]));
      return _p$11;
    });
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$9]), "focus", []);
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_button) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_button, "click", []);
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$11 = "[data-testid=\"source-editor-input\"]";
    const v_editor = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$11]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$12 = "activity";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "get", [_p$12]);
    const _p$13 = "code";
    const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$13);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$14, () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionStart"), 15);
      return _p$15;
    }), () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionEnd"), 23);
      return _p$15;
    }), () => {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$15 = ".moonstem-preview canvas";
      const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "querySelector", [_p$15]), "width"), 0, ">");
      return _p$16;
    });
  };
  const v_probe9 = _p$10;
  const _p$11 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames", []);
  const v_probe10 = _p$11;
  const _p$12 = (v_n) => {
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "setSelectionRange", [15, 23]);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$13 = "select";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$13, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }], 1))])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe11 = _p$12;
  const _p$13 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$14 = (v_k) => {
      const _p$15 = "position:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$15]), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "start"), 15);
        return _p$16;
      }), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "end"), 23);
        return _p$16;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$14]);
  };
  const v_probe12 = _p$13;
  const _p$14 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$15 = "[data-testid=source-editor-input]";
    const v_n = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$15]);
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionStart"), 15);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$16, () => {
      const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionEnd"), 23);
      return _p$17;
    });
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge6global("innerWidth"), 390);
    return _p$16;
  };
  const v_probe14 = _p$15;
  const _p$16 = (v_n) => {
    const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$18 = ".work-document-preview";
    const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "scrollHeight"), 2500, ">");
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3put(v_n, "scrollTop", 1533);
  const v_probe17 = _p$18;
  const _p$19 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$20 = (v_k) => {
      const _p$21 = "moondesk.reading:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "startsWith", [_p$21]), () => {
        const _p$22 = "reading.md";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$22]);
      }), () => {
        const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "top"), 1533);
        return _p$22;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$20]);
  };
  const v_probe18 = _p$19;
  const _p$20 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$21 = ".work-document-preview";
    const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$21]), "scrollTop"), 1533);
    return _p$22;
  };
  const v_probe19 = _p$20;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }], 20));
}

return _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize({})["probe18"](...args);
}
export function probe19(...args) {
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
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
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
function _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize(_bindings) {
  const _p = (v_n) => {
    const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$2;
  };
  const v_probe0 = _p;
  const _p$2 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "inert");
  const v_probe1 = _p$2;
  const _p$3 = (v_n) => {
    const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_n, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "activeElement"));
    return _p$4;
  };
  const v_probe2 = _p$3;
  const _p$4 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "isConnected");
  const v_probe3 = _p$4;
  const _p$5 = () => {
    const v_pending = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
    const v_request = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame");
    const v_cancel = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame");
    const v_id = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$6 = (v_fn) => {
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_id.val) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
      v_id.val = _p$7;
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "set", [v_id.val, v_fn]);
      return v_id.val;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "requestAnimationFrame", _p$6);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$7 = (v_key) => {
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "delete", [v_key]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_cancel, "call", [_M0FP36vectie14moondesk_2dweb6bridge6global("window"), v_key]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "cancelAnimationFrame", _p$7);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
    const _p$8 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", v_request);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "cancelAnimationFrame", v_cancel);
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "hidden");
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
      const _p$9 = "visibilitychange";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$9])]);
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "values", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$2) {
          const item_736 = _bind$3[_];
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "requestAnimationFrame", [item_736]);
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames");
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "restoreFrames", _p$8);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe4 = _p$5;
  const _p$6 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$7 = "hidden";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "defineProperty", [_tmp$2, _p$7, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "configurable", _1: true }, { _0: "value", _1: true }], 2))]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$8 = "visibilitychange";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$8])]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "querySelector", [_p$9]), "click", []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe5 = _p$6;
  const _p$7 = (arg_0) => {
    const v_mode = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "0");
    const v_activity = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "1");
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$8 = "activity";
    const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "get", [_p$8]), v_activity);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$9, () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".title-bar [aria-current=\"page\"]";
      const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]), "dataset"), "testid"), v_mode);
      return _p$11;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = ".moonstem-preview canvas";
      const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$10]));
      return _p$11;
    });
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = ".title-bar [data-testid=\"mode-packs\"]";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$9]), "focus", []);
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_button) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_button, "click", []);
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$11 = "[data-testid=\"source-editor-input\"]";
    const v_editor = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$11]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$12 = "activity";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "get", [_p$12]);
    const _p$13 = "code";
    const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$13);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$14, () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionStart"), 15);
      return _p$15;
    }), () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionEnd"), 23);
      return _p$15;
    }), () => {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$15 = ".moonstem-preview canvas";
      const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "querySelector", [_p$15]), "width"), 0, ">");
      return _p$16;
    });
  };
  const v_probe9 = _p$10;
  const _p$11 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "restoreFrames", []);
  const v_probe10 = _p$11;
  const _p$12 = (v_n) => {
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "setSelectionRange", [15, 23]);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$13 = "select";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_n, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$13, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }], 1))])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_probe11 = _p$12;
  const _p$13 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$14 = (v_k) => {
      const _p$15 = "position:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$15]), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "start"), 15);
        return _p$16;
      }), () => {
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "end"), 23);
        return _p$16;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$14]);
  };
  const v_probe12 = _p$13;
  const _p$14 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$15 = "[data-testid=source-editor-input]";
    const v_n = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$15]);
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionStart"), 15);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$16, () => {
      const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "selectionEnd"), 23);
      return _p$17;
    });
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge6global("innerWidth"), 390);
    return _p$16;
  };
  const v_probe14 = _p$15;
  const _p$16 = (v_n) => {
    const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "scrollWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "clientWidth"), "<=");
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$18 = ".work-document-preview";
    const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "scrollHeight"), 2500, ">");
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3put(v_n, "scrollTop", 1533);
  const v_probe17 = _p$18;
  const _p$19 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage")]);
    const _p$20 = (v_k) => {
      const _p$21 = "moondesk.reading:";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "startsWith", [_p$21]), () => {
        const _p$22 = "reading.md";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_k, "includes", [_p$22]);
      }), () => {
        const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_k))]), "top"), 1533);
        return _p$22;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$20]);
  };
  const v_probe18 = _p$19;
  const _p$20 = () => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$21 = ".work-document-preview";
    const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$21]), "scrollTop"), 1533);
    return _p$22;
  };
  const v_probe19 = _p$20;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }], 20));
}

return _M0FP36vectie14moondesk_2dweb29work__continuity__probes__mjs10initialize({})["probe19"](...args);
}
