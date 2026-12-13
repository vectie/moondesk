// Generated from ui/desk-web/specialist_task_explorer_js/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "./specialist-task-form.js"
import * as deskImport1 from "./specialist-task-results.js"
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
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol = (n) => Object.is(typeof n, "symbol");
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
function _M0FP36vectie14moondesk_2dweb6bridge4kind(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(item) ? "string" : _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(item) ? "boolean" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(item) ? "number" : _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) ? "undefined" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol(item) ? "symbol" : _M0FP36vectie14moondesk_2dweb6bridge7present(_M0FP36vectie14moondesk_2dweb6bridge3get(item, "call")) ? "function" : "object";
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
function _M0FP36vectie14moondesk_2dweb30specialist__task__explorer__js10initialize(bindings) {
  const v_default_task_exploration = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_task_exploration_statuses = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_validate_task_exploration = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_explore_task_rows = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p = (v_form, v_options) => {
    const v_keys = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "taskInputKeys"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_form, "template")]);
    const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_options);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$2, () => {
      const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge4kind(v_options);
      const _p$4 = "object";
      const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_p$3, _p$4);
      return _p$5;
    }), () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "isArray", [v_options])), () => {
      const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [v_options]), "length"), 5);
      return _p$3;
    }), () => {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [v_default_task_exploration.val]);
      const _p$3 = (v_key) => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "hasOwn", [v_options, v_key]);
      const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "every", [_p$3]));
      return _p$4;
    }), () => {
      const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge4kind(_M0FP36vectie14moondesk_2dweb6bridge3get(v_options, "query"));
      const _p$4 = "string";
      const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_p$3, _p$4);
      return _p$5;
    }), () => {
      const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_options, "query"), "length"), 200, ">");
      return _p$3;
    }), () => {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_options, "query");
      const _p$3 = "\u0000";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "includes", [_p$3]);
    }), () => {
      const _p$3 = "";
      const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4list([_p$3]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_keys])])), "includes", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_options, "field")]));
      return _p$4;
    }), () => {
      const _p$3 = "";
      const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4list([_p$3]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_keys])])), "includes", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_options, "sort")]));
      return _p$4;
    }), () => {
      const _tmp = v_task_exploration_statuses.val;
      const _p$3 = (arg_0) => {
        const v_value = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "0");
        const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_value, _M0FP36vectie14moondesk_2dweb6bridge3get(v_options, "status"));
        return _p$4;
      };
      const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "some", [_p$3]));
      return _p$4;
    }), () => {
      const _p$3 = "asc";
      const _p$4 = "desc";
      const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$3, _p$4]), "includes", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_options, "direction")]));
      return _p$5;
    }))) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$3 = "Choose supported task fields, a task status and an order; keep literal search within 200 characters.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$3]));
    }
    const object_1511 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_1511, v_options]);
    return object_1511;
  };
  v_validate_task_exploration.val = _p;
  const _p$2 = (v_csv, arg_1) => {
    const v_options = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "exploration"), () => v_default_task_exploration.val));
    const v_inspected = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_query = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_view = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_validate_task_exploration.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "creator"), "task_form"), v_options]);
    const v_keys = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "taskInputKeys"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "creator"), "task_form"), "template")]);
    const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "inspected"), "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "rows"), "length"));
    v_inspected.val = _p$3;
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge5truth(v_inspected.val) ? _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "inspected") : _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const _p$4 = (v_row, v_index) => {
      const v_observations = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "observations"), () => _M0FP36vectie14moondesk_2dweb6bridge4list([]));
      const _p$5 = (v_item) => {
        const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "row_index"), v_index);
        return _p$6;
      };
      v_observations.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "filter", [_p$5]);
      const _tmp$3 = v_observations.val;
      const _p$6 = (v_item) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "sameObservedTask"), [v_item, v_csv, v_row]);
      const v_matching = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "filter", [_p$6]), "length");
      const _tmp$4 = { _0: "index", _1: v_index };
      const _tmp$5 = { _0: "row", _1: v_row };
      const _tmp$6 = { _0: "matching", _1: v_matching };
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_observations.val, "length")) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_matching);
      return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, _tmp$6, { _0: "historical", _1: _p$7 }], 4));
    };
    const v_entries = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "map", [_p$4]);
    const v_counts = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "all", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_entries, "length") }, { _0: "ready", _1: 0 }, { _0: "needs-correction", _1: 0 }, { _0: "corrected", _1: 0 }, { _0: "observed", _1: 0 }, { _0: "unobserved", _1: 0 }, { _0: "historical", _1: 0 }], 7));
    const _p$5 = (v_entry, v_status) => {
      const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_entry, "row"), "errors"), "length"));
      const v_ready = _p$6;
      const _p$7 = "all";
      const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_status, _p$7);
      return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$8, () => {
        const _p$9 = "ready";
        const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_status, _p$9);
        return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$10, () => v_ready);
      }), () => {
        const _p$9 = "needs-correction";
        const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_status, _p$9);
        return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$10, () => {
          const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_ready);
          return _p$11;
        });
      }), () => {
        const _p$9 = "corrected";
        const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_status, _p$9);
        return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$10, () => {
          const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_entry, "row"), "corrected"), "length"), 0, ">");
          return _p$11;
        });
      }), () => {
        const _p$9 = "observed";
        const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_status, _p$9);
        return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$10, () => {
          const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_entry, "matching"), 0, ">");
          return _p$11;
        });
      }), () => {
        const _p$9 = "unobserved";
        const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_status, _p$9);
        return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$10, () => v_ready), () => {
          const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_entry, "matching"));
          return _p$11;
        });
      }), () => {
        const _p$9 = "historical";
        const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_status, _p$9);
        return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$10, () => {
          const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_entry, "historical"), 0, ">");
          return _p$11;
        }), () => {
          const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_entry, "matching"));
          return _p$11;
        });
      });
    };
    const v_has_status = _p$5;
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_entries);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$2) {
        const item_2738 = _bind$3[_];
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_task_exploration_statuses.val, "slice", [1]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$3 = 0;
        while (true) {
          const _$2 = _tmp$3;
          if (_$2 < _bind$5) {
            const item_2767 = _bind$6[_$2];
            const v_status = _M0FP36vectie14moondesk_2dweb6bridge3get(item_2767, "0");
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_has_status, [item_2738, v_status]))) {
              _M0FP36vectie14moondesk_2dweb6bridge3get(v_counts, _M0FP36vectie14moondesk_2dweb6bridge4text(v_status));
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_counts, _M0FP36vectie14moondesk_2dweb6bridge4text(v_status), _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_counts, _M0FP36vectie14moondesk_2dweb6bridge4text(v_status)), 1));
            }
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
    v_query.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_view, "query"), "toLowerCase", []);
    const _p$6 = (v_row, v_key) => {
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge4kind(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "values"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_key)));
      const _p$8 = "string";
      const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_p$7, _p$8);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$9)) {
        return _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "values"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_key));
      } else {
        const _p$10 = "";
        return _p$10;
      }
    };
    const v_value = _p$6;
    const _p$7 = (v_entry) => _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_has_status, [v_entry, _M0FP36vectie14moondesk_2dweb6bridge3get(v_view, "status")]), () => {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_view, "field")) ? _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_view, "field")]) : v_keys;
      const _p$8 = (v_key) => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_value, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_entry, "row"), v_key]), "toLowerCase", []), "includes", [v_query.val]);
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "some", [_p$8]);
    });
    const v_visible = _M0FP36vectie14moondesk_2dweb6bridge4call(v_entries, "filter", [_p$7]);
    const _p$8 = (v_a, v_b) => {
      const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_view, "sort"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$9)) {
        let _tmp$3;
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_view, "direction");
        const _p$10 = "asc";
        const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$10);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$11)) {
          const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_a, "index")) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_b, "index"));
          _tmp$3 = _p$12;
        } else {
          const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_b, "index")) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_a, "index"));
          _tmp$3 = _p$12;
        }
        return _tmp$3;
      }
      const v_left = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_value, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_a, "row"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_view, "sort")]), "toLowerCase", []);
      const v_right = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_value, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_b, "row"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_view, "sort")]), "toLowerCase", []);
      let v_ordered;
      const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_left, v_right, "<");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$10)) {
        const _p$11 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
        v_ordered = _p$11;
      } else {
        const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_left, v_right, ">");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$11)) {
          v_ordered = 1;
        } else {
          v_ordered = 0;
        }
      }
      let _tmp$3;
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_view, "direction");
      const _p$11 = "asc";
      const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$11);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$12)) {
        _tmp$3 = v_ordered;
      } else {
        const _p$13 = -_M0FP36vectie14moondesk_2dweb6bridge6number(v_ordered);
        _tmp$3 = _p$13;
      }
      return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_tmp$3, () => {
        const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_a, "index")) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_b, "index"));
        return _p$13;
      });
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_visible, "sort", [_p$8]);
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "options", _1: v_view }, { _0: "inspected", _1: v_inspected.val }, { _0: "entries", _1: v_visible }, { _0: "counts", _1: v_counts }, { _0: "total", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "rows"), "length") }], 5));
  };
  v_explore_task_rows.val = _p$2;
  const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
  const _p$3 = "";
  const _tmp$2 = { _0: "query", _1: _p$3 };
  const _p$4 = "";
  const _tmp$3 = { _0: "field", _1: _p$4 };
  const _p$5 = "all";
  const _tmp$4 = { _0: "status", _1: _p$5 };
  const _p$6 = "";
  const _tmp$5 = { _0: "sort", _1: _p$6 };
  const _p$7 = "asc";
  v_default_task_exploration.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "freeze", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, _tmp$5, { _0: "direction", _1: _p$7 }], 5))]);
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
  const _p$8 = "all";
  const _p$9 = "All tasks";
  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$8, _p$9]);
  const _p$10 = "ready";
  const _p$11 = "Ready to select";
  const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$10, _p$11]);
  const _p$12 = "needs-correction";
  const _p$13 = "Needs correction";
  const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$12, _p$13]);
  const _p$14 = "corrected";
  const _p$15 = "With corrected inputs";
  const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$14, _p$15]);
  const _p$16 = "observed";
  const _p$17 = "With matching observations";
  const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$16, _p$17]);
  const _p$18 = "unobserved";
  const _p$19 = "Ready without matching observations";
  const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$18, _p$19]);
  const _p$20 = "historical";
  const _p$21 = "Only historical observations";
  v_task_exploration_statuses.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "freeze", [_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$20, _p$21])])]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "defaultTaskExploration", _1: v_default_task_exploration.val }, { _0: "taskExplorationStatuses", _1: v_task_exploration_statuses.val }, { _0: "validateTaskExploration", _1: v_validate_task_exploration.val }, { _0: "exploreTaskRows", _1: v_explore_task_rows.val }], 4));
}

const deskModule = _M0FP36vectie14moondesk_2dweb30specialist__task__explorer__js10initialize({"taskInputKeys": deskImport0["taskInputKeys"], "sameObservedTask": deskImport1["sameObservedTask"]});
export const defaultTaskExploration = deskModule["defaultTaskExploration"];
export const taskExplorationStatuses = deskModule["taskExplorationStatuses"];
export const validateTaskExploration = deskModule["validateTaskExploration"];
export const exploreTaskRows = deskModule["exploreTaskRows"];
