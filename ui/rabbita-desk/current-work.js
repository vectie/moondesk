// Generated from ui/desk-web/current_work_js/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "./work-results.js"
import * as deskImport1 from "./ui-icons.js"
import * as deskImport2 from "./ui-locale.js"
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
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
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
function _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x) {
  return new _M0TPC13ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x);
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
function _M0FP36vectie14moondesk_2dweb17current__work__js10initialize(bindings) {
  const v_work_visit = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_current_work = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_render_current_work = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p = (v_state, v_visits, arg_2) => {
    const v_now = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_2, () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Date"), "now", []));
    let v_file;
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "workspace_mode");
    const _p$2 = "Wiki";
    const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp, _p$2);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$3)) {
      v_file = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "opened_document");
    } else {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "workspace_mode");
      const _p$4 = "Code";
      const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$4);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
        v_file = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "opened_source");
      } else {
        const _p$6 = "";
        v_file = _p$6;
      }
    }
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "workspace_mode");
    const _p$4 = "Code";
    const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$4);
    const v_task = _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$5, () => {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "code_tasks");
      const _p$6 = (v_t) => {
        const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_t, "id"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "code_session_id"));
        return _p$7;
      };
      return _M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$3, "find", [_p$6]);
    });
    const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_task);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$6, () => {
      const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_file);
      return _p$7;
    }))) {
      return v_visits;
    }
    let v_key;
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_task)) {
      const _p$7 = "code:";
      v_key = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$7, _M0FP36vectie14moondesk_2dweb6bridge3get(v_task, "id"));
    } else {
      const _p$7 = "file:";
      v_key = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$7, v_file);
    }
    const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_visits, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "key"), v_key);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$7, () => {
      const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_visits, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "title"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_task, "title"));
      return _p$8;
    }))) {
      return v_visits;
    }
    const _tmp$3 = { _0: "key", _1: v_key };
    let _tmp$4;
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_task)) {
      const _p$8 = "";
      _tmp$4 = _p$8;
    } else {
      _tmp$4 = v_file;
    }
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, { _0: "file", _1: _tmp$4 }, { _0: "task", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_task, "id") }, { _0: "title", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_task, "title") }, { _0: "date", _1: v_now }], 5))]);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
    const _p$8 = (v_v) => {
      const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_v, "key"), v_key);
      return _p$9;
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_tmp$5, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_visits, "filter", [_p$8])])])), "slice", [0, 24]);
  };
  v_work_visit.val = _p;
  const _p$2 = (v_state, v_threads, arg_2, arg_3) => {
    const v_receipts = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_2, () => _M0FP36vectie14moondesk_2dweb6bridge4list([]));
    const v_schedules = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_3, () => _M0FP36vectie14moondesk_2dweb6bridge4list([]));
    const v_rows = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
    const v_covered = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Set"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "recent_directories"), () => _M0FP36vectie14moondesk_2dweb6bridge4list([]))]);
    const _p$3 = (v_item) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resultTimestamp"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "position"), "updated_at"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "updated_at")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "created_at"))]);
    const v_time = _p$3;
    const _p$4 = (v_item) => {
      const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_rows, "has", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "key")]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_rows, "set", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "key"), v_item]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_remember = _p$4;
    const v_bundles = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resultBundles"), [v_state, v_threads, v_receipts, v_schedules]);
    const v_pending = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Set"), [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "pendingResults"), [v_bundles])]);
    const _p$5 = (v_item) => {
      let _tmp;
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "conversation_kind");
      const _p$6 = "code";
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$6);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
        const _p$8 = "code:";
        _tmp = _p$8;
      } else {
        const _p$8 = "thread:";
        _tmp = _p$8;
      }
      return _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp, _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "conversation_id"));
    };
    const v_task_key = _p$5;
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_bundles);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_1385 = _bind$3[_];
        _L: {
          const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_pending, "has", [item_1385]));
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$6)) {
            break _L;
          }
          const v_key = _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(item_1385, "conversation_id")) ? _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_task_key, [item_1385]) : _M0FP36vectie14moondesk_2dweb6bridge3get(item_1385, "id");
          const _tmp$2 = { _0: "key", _1: v_key };
          const _p$7 = "result";
          const _tmp$3 = { _0: "kind", _1: _p$7 };
          const _tmp$4 = { _0: "item", _1: item_1385 };
          const _p$8 = "review";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_remember, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, { _0: "icon", _1: _p$8 }, { _0: "title", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(item_1385, "title") }, { _0: "pending", _1: true }, { _0: "date", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_time, [item_1385]) }], 7))]);
          const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_1385, "artifacts");
          const _p$9 = (v_file) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_covered, "add", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_file, "path")]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "forEach", [_p$9]);
          break _L;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_threads);
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$5) {
        const item_1692 = _bind$6[_];
        _L: {
          const v_path = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_1692, "position"), "document"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(item_1692, "document"));
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_path)) {
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_covered, "add", [v_path]);
          }
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(item_1692, "archived"))) {
            break _L;
          }
          const _p$6 = "thread:";
          const _tmp$3 = { _0: "key", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(_p$6, _M0FP36vectie14moondesk_2dweb6bridge3get(item_1692, "id")) };
          const _p$7 = "thread";
          const _tmp$4 = { _0: "kind", _1: _p$7 };
          const _p$8 = "chat";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_remember, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, { _0: "icon", _1: _p$8 }, { _0: "item", _1: item_1692 }, { _0: "title", _1: _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(item_1692, "title"), () => v_path), () => {
            const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "uiText");
            const _p$9 = "Document conversation";
            return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_p$9]);
          }) }, { _0: "date", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_time, [item_1692]) }], 6))]);
          break _L;
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "visits"), () => _M0FP36vectie14moondesk_2dweb6bridge4list([])));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$8) {
        const item_2031 = _bind$9[_];
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(item_2031, "file"), () => {
          const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_covered, "has", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_2031, "file")]));
          return _p$6;
        }))) {
          const object_2130 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_2130, item_2031]);
          const _p$6 = "file";
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_2130, "kind", _p$6);
          const _p$7 = "files";
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_2130, "icon", _p$7);
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_2130, "item", _M0FP36vectie14moondesk_2dweb6bridge3get(item_2031, "file"));
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_2031, "file");
          const _p$8 = "/";
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_2130, "title", _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "split", [_p$8]), "pop", []));
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_remember, [object_2130]);
        }
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(item_2031, "task"))) {
          const v_task = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "code_tasks");
          const _p$6 = (v_t) => {
            const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_t, "id"), _M0FP36vectie14moondesk_2dweb6bridge3get(item_2031, "task"));
            return _p$7;
          };
          v_task.val = _M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$4, "find", [_p$6]);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(v_task.val, () => {
            const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "code_listed"));
            return _p$7;
          }))) {
            const object_2364 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
            _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_2364, item_2031]);
            const _p$7 = "code";
            _M0FP36vectie14moondesk_2dweb6bridge3put(object_2364, "kind", _p$7);
            const _p$8 = "code";
            _M0FP36vectie14moondesk_2dweb6bridge3put(object_2364, "icon", _p$8);
            _M0FP36vectie14moondesk_2dweb6bridge3put(object_2364, "item", _M0FP36vectie14moondesk_2dweb6bridge11alternative(v_task.val, () => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(item_2031, "task") }], 1))));
            _M0FP36vectie14moondesk_2dweb6bridge3put(object_2364, "title", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_task.val, "title"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(item_2031, "title")), () => {
              const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "uiText");
              const _p$9 = "Coding task";
              return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_p$9]);
            }));
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_remember, [object_2364]);
          }
        }
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "code_tasks"), () => _M0FP36vectie14moondesk_2dweb6bridge4list([])));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$11) {
        const item_2510 = _bind$12[_];
        const _p$6 = "code:";
        const _tmp$5 = { _0: "key", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(_p$6, _M0FP36vectie14moondesk_2dweb6bridge3get(item_2510, "id")) };
        const _p$7 = "code";
        const _tmp$6 = { _0: "kind", _1: _p$7 };
        const _p$8 = "code";
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_remember, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, { _0: "icon", _1: _p$8 }, { _0: "item", _1: item_2510 }, { _0: "title", _1: _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(item_2510, "title"), () => {
          const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "uiText");
          const _p$9 = "Coding task";
          return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$9]);
        }) }, { _0: "date", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_time, [item_2510]) }], 6))]);
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "saved_work"), () => _M0FP36vectie14moondesk_2dweb6bridge4list([])));
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$14) {
        const item_2694 = _bind$15[_];
        const _p$6 = "saved:";
        const _tmp$6 = { _0: "key", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(_p$6, _M0FP36vectie14moondesk_2dweb6bridge3get(item_2694, "query")) };
        const _p$7 = "saved";
        const _tmp$7 = { _0: "kind", _1: _p$7 };
        const _p$8 = "history";
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_remember, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, _tmp$7, { _0: "icon", _1: _p$8 }, { _0: "item", _1: item_2694 }, { _0: "title", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(item_2694, "title") }, { _0: "date", _1: 0 }], 6))]);
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "recent_paths"), () => _M0FP36vectie14moondesk_2dweb6bridge4list([])));
    const _bind$17 = _bind$16.len;
    const _bind$18 = _bind$16.buf;
    let _tmp$6 = 0;
    while (true) {
      const _ = _tmp$6;
      if (_ < _bind$17) {
        const item_2856 = _bind$18[_];
        const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_covered, "has", [item_2856]));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$6)) {
          const _p$7 = "file:";
          const _tmp$7 = { _0: "key", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(_p$7, item_2856) };
          const _p$8 = "file";
          const _tmp$8 = { _0: "kind", _1: _p$8 };
          const _p$9 = "files";
          const _tmp$9 = { _0: "icon", _1: _p$9 };
          const _tmp$10 = { _0: "item", _1: item_2856 };
          const _p$10 = "/";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_remember, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$8, _tmp$9, _tmp$10, { _0: "title", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(item_2856, "split", [_p$10]), "pop", []) }, { _0: "date", _1: 0 }], 6))]);
        }
        _tmp$6 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_bundles);
    const _bind$20 = _bind$19.len;
    const _bind$21 = _bind$19.buf;
    let _tmp$7 = 0;
    while (true) {
      const _ = _tmp$7;
      if (_ < _bind$20) {
        const item_3051 = _bind$21[_];
        _L: {
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(item_3051, "attention"), () => {
            const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(item_3051, "conversation_id"));
            return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$6, () => _M0FP36vectie14moondesk_2dweb6bridge3get(item_3051, "goal_id")), () => {
              const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_pending])]));
              const _p$7 = (v_p) => {
                const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_p, "goal_id"), _M0FP36vectie14moondesk_2dweb6bridge3get(item_3051, "goal_id"));
                return _p$8;
              };
              return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "some", [_p$7]);
            });
          }), () => {
            const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_3051, "artifacts");
            const _p$6 = (v_file) => {
              const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "runtimeFile"), [v_file]));
              return _p$7;
            };
            const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "some", [_p$6]));
            return _p$7;
          }))) {
            break _L;
          }
          const _p$6 = (v_t) => {
            const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_t, "id"), _M0FP36vectie14moondesk_2dweb6bridge3get(item_3051, "conversation_id"));
            return _p$7;
          };
          const v_thread = _M0FP36vectie14moondesk_2dweb6bridge4call(v_threads, "find", [_p$6]);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_thread, "archived"))) {
            break _L;
          }
          const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_3051, "artifacts");
          const _p$7 = (v_file) => {
            const _p$8 = "file:";
            return _M0FP36vectie14moondesk_2dweb6bridge4call(v_rows, "has", [_M0FP36vectie14moondesk_2dweb6bridge3add(_p$8, _M0FP36vectie14moondesk_2dweb6bridge3get(v_file, "path"))]);
          };
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "some", [_p$7]))) {
            break _L;
          }
          let v_key;
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(item_3051, "conversation_id"))) {
            v_key = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_task_key, [item_3051]);
          } else {
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(item_3051, "goal_id"))) {
              const _p$8 = "goal:";
              v_key = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$8, _M0FP36vectie14moondesk_2dweb6bridge3get(item_3051, "goal_id"));
            } else {
              v_key = _M0FP36vectie14moondesk_2dweb6bridge3get(item_3051, "id");
            }
          }
          const _tmp$9 = { _0: "key", _1: v_key };
          const _p$8 = "result";
          const _tmp$10 = { _0: "kind", _1: _p$8 };
          const _p$9 = "complete";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_remember, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$9, _tmp$10, { _0: "icon", _1: _p$9 }, { _0: "item", _1: item_3051 }, { _0: "title", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(item_3051, "title") }, { _0: "date", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_time, [item_3051]) }], 6))]);
          break _L;
        }
        _tmp$7 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_rows, "values", [])])]));
    const _p$6 = (v_a, v_b) => {
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("Number");
      const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_b, "pending"));
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7);
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$8]));
      const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6global("Number");
      const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_a, "pending"));
      const _p$10 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$9);
      const _p$11 = _tmp$10 - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_p$10]));
      return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$11, () => {
        const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_b, "date")) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_a, "date"));
        return _p$12;
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "sort", [_p$6]);
  };
  v_current_work.val = _p$2;
  const _p$3 = (v_host, v_rows, v_open, arg_3) => {
    const group_3808 = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_3, () => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    const v_compact = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(_M0FP36vectie14moondesk_2dweb6bridge3get(group_3808, "compact"), () => false);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
    const _p$4 = (v_row) => _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "key"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "title"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "pending"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "item"), "revision"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "date")]);
    const v_signature = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "stringify", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_rows, "map", [_p$4])]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_host, "openWork", v_open);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_host, "workRows", v_rows);
    const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_host, "workSignature"), v_signature);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_host, "workSignature", v_signature);
    const v_doc = _M0FP36vectie14moondesk_2dweb6bridge3get(v_host, "ownerDocument");
    const v_fragment = _M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "createDocumentFragment", []);
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([true, false]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$2) {
        const item_4241 = _bind$3[_];
        _L: {
          const _p$6 = (v_row) => {
            const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "pending"));
            const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7);
            const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_p$8, item_4241);
            return _p$9;
          };
          const v_group = _M0FP36vectie14moondesk_2dweb6bridge4call(v_rows, "filter", [_p$6]);
          const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_group, "length"));
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
            break _L;
          }
          const _p$8 = "h3";
          const v_heading = _M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "createElement", [_p$8]);
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "uiText");
          let _tmp$4;
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(item_4241)) {
            const _p$9 = "Needs attention";
            _tmp$4 = _p$9;
          } else {
            const _p$9 = "Recent work";
            _tmp$4 = _p$9;
          }
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_heading, "textContent", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_tmp$4]));
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_fragment, "append", [v_heading]);
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge5truth(v_compact) ? _M0FP36vectie14moondesk_2dweb6bridge4call(v_group, "slice", [0, _M0FP36vectie14moondesk_2dweb6bridge5truth(item_4241) ? 3 : 5]) : v_group);
          const _bind$5 = _bind$4.len;
          const _bind$6 = _bind$4.buf;
          let _tmp$5 = 0;
          while (true) {
            const _$2 = _tmp$5;
            if (_$2 < _bind$5) {
              const item_4531 = _bind$6[_$2];
              let _tmp$6;
              const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_4531, "kind");
              const _p$9 = "saved";
              const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$7, _p$9);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$10)) {
                const _p$11 = "a";
                _tmp$6 = _p$11;
              } else {
                const _p$11 = "button";
                _tmp$6 = _p$11;
              }
              const v_button = _M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "createElement", [_tmp$6]);
              const _p$11 = "current-work-row";
              let _tmp$8;
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(item_4241)) {
                const _p$12 = " needs-attention";
                _tmp$8 = _p$12;
              } else {
                const _p$12 = "";
                _tmp$8 = _p$12;
              }
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "className", _M0FP36vectie14moondesk_2dweb6bridge3add(_p$11, _tmp$8));
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "innerHTML", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "iconMarkup"), [_M0FP36vectie14moondesk_2dweb6bridge3get(item_4531, "icon")]));
              const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "userContent");
              const _p$12 = "span";
              const v_title = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "createElement", [_p$12])]);
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_title, "textContent", _M0FP36vectie14moondesk_2dweb6bridge3get(item_4531, "title"));
              let _tmp$10;
              const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_4531, "kind");
              const _p$13 = "file";
              const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$11, _p$13);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$14)) {
                _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_4531, "item");
              } else {
                _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_4531, "title");
              }
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "title", _tmp$10);
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_button, "append", [v_title]);
              const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_4531, "kind");
              const _p$15 = "saved";
              const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$12, _p$15);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$16)) {
                _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "href", _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_4531, "item"), "query"));
              } else {
                const _p$17 = "button";
                _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "type", _p$17);
                const _p$18 = () => {
                  const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_host, "workRows");
                  const _p$19 = (v_r) => {
                    const _p$20 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_r, "key"), _M0FP36vectie14moondesk_2dweb6bridge3get(item_4531, "key"));
                    return _p$20;
                  };
                  return _M0FP36vectie14moondesk_2dweb6bridge4call(v_host, "openWork", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "find", [_p$19])]);
                };
                _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "onclick", _p$18);
              }
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_fragment, "append", [v_button]);
              _tmp$5 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_compact, () => {
            const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_group, "length"), _M0FP36vectie14moondesk_2dweb6bridge5truth(item_4241) ? 3 : 5, ">");
            return _p$9;
          }))) {
            const _p$9 = "button";
            const v_more = _M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "createElement", [_p$9]);
            const _p$10 = "current-work-more";
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_more, "className", _p$10);
            const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "uiText");
            const _p$11 = "Show all";
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_more, "textContent", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$11]));
            const _p$12 = () => {
              const _p$13 = "all";
              return _M0FP36vectie14moondesk_2dweb6bridge4call(v_host, "openWork", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "kind", _1: _p$13 }], 1))]);
            };
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_more, "onclick", _p$12);
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_fragment, "append", [v_more]);
          }
          break _L;
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_host, "replaceChildren", [v_fragment]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_render_current_work.val = _p$3;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workVisit", _1: v_work_visit.val }, { _0: "currentWork", _1: v_current_work.val }, { _0: "renderCurrentWork", _1: v_render_current_work.val }], 3));
}

const deskModule = _M0FP36vectie14moondesk_2dweb17current__work__js10initialize({"pendingResults": deskImport0["pendingResults"], "resultBundles": deskImport0["resultBundles"], "resultTimestamp": deskImport0["resultTimestamp"], "runtimeFile": deskImport0["runtimeFile"], "iconMarkup": deskImport1["iconMarkup"], "uiText": deskImport2["uiText"], "userContent": deskImport2["userContent"]});
export const workVisit = deskModule["workVisit"];
export const currentWork = deskModule["currentWork"];
export const renderCurrentWork = deskModule["renderCurrentWork"];
