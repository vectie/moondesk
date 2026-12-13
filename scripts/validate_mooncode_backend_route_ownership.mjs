// Generated from ui/desk-web/validate_mooncode_backend_route_ownership_mjs/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "node:fs"
import * as deskImport1 from "node:path"
import * as deskImport2 from "node:url"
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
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
function _M0FP36vectie14moondesk_2dweb50validate__mooncode__backend__route__ownership__mjs10initialize(bindings) {
  const v_assert = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_read = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_collect_unique = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_assert_same_set = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = (v_condition, v_message) => {
    const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_condition);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$3)) {
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Error"), [v_message]));
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_assert.val = _p$2;
  const _p$3 = (v_file) => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "fs");
    const _p$4 = "utf8";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "readFileSync", [v_file, _p$4]);
  };
  v_read.val = _p$3;
  const _p$4 = (v_label, v_text, v_regex) => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "matchAll", [v_regex])])]));
    const _p$5 = (v_match) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_match, _M0FP36vectie14moondesk_2dweb6bridge4text(1));
    const v_values = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "map", [_p$5]);
    const v_unique = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Set"), [v_values])])])), "sort", []);
    const _p$6 = (v_value, v_index) => {
      const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(v_values, "indexOf", [v_value]), v_index);
      return _p$7;
    };
    const v_duplicates = _M0FP36vectie14moondesk_2dweb6bridge4call(v_values, "filter", [_p$6]);
    const _tmp$2 = v_assert.val;
    const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_unique, "length"), 0, ">");
    const _p$8 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_label)} must expose its contract-backed route helpers`;
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$7, _p$8]);
    const _tmp$3 = v_assert.val;
    const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_duplicates, "length"), 0);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4text(v_label);
    const _p$10 = ", ";
    const _p$11 = `${_tmp$4} has duplicate route helpers: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(v_duplicates, "join", [_p$10]))}`;
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$9, _p$11]);
    return v_unique;
  };
  v_collect_unique.val = _p$4;
  const _p$5 = (v_left_label, v_left, v_right_label, v_right) => {
    const _p$6 = (v_value) => {
      const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_right, "includes", [v_value]));
      return _p$7;
    };
    const v_missing = _M0FP36vectie14moondesk_2dweb6bridge4call(v_left, "filter", [_p$6]);
    const _p$7 = (v_value) => {
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_left, "includes", [v_value]));
      return _p$8;
    };
    const v_extra = _M0FP36vectie14moondesk_2dweb6bridge4call(v_right, "filter", [_p$7]);
    const _tmp = v_assert.val;
    const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_missing, "length"), 0);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$8, () => {
      const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_extra, "length"), 0);
      return _p$9;
    });
    const _p$9 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_left_label)} and ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_right_label)} route helpers differ`;
    let _tmp$3;
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_missing, "length"))) {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4text(v_right_label);
      const _p$10 = ", ";
      const _p$11 = `missing from ${_tmp$4}: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(v_missing, "join", [_p$10]))}`;
      _tmp$3 = _p$11;
    } else {
      const _p$10 = "";
      _tmp$3 = _p$10;
    }
    const _tmp$4 = _tmp$3;
    let _tmp$5;
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_extra, "length"))) {
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4text(v_right_label);
      const _p$10 = ", ";
      const _p$11 = `extra in ${_tmp$6}: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(v_extra, "join", [_p$10]))}`;
      _tmp$5 = _p$11;
    } else {
      const _p$10 = "";
      _tmp$5 = _p$10;
    }
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$9, _tmp$4, _tmp$5]), "filter", [_M0FP36vectie14moondesk_2dweb6bridge6global("Boolean")]);
    const _p$10 = "\n";
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_tmp$2, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "join", [_p$10])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_assert_same_set.val = _p$5;
  const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path");
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path"), "dirname", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "fileURLToPath"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "meta"), "url")])]);
  const _p$6 = "..";
  const v_repo_root = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "resolve", [_tmp$2, _p$6]);
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path");
  const _p$7 = "internal/mooncode/adapter_protocol.mbt";
  const v_route_contracts_path = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "join", [v_repo_root, _p$7]);
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path");
  const _p$8 = "internal/moonwiki/api_mooncode_router.mbt";
  const v_router_path = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "join", [v_repo_root, _p$8]);
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path");
  const _p$9 = "internal/moonwiki/mooncode_backend_route_contract_wbtest.mbt";
  const v_backend_route_test_path = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "join", [v_repo_root, _p$9]);
  const v_route_contracts = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_read.val, [v_route_contracts_path]);
  const v_router = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_read.val, [v_router_path]);
  const v_backend_route_test = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_read.val, [v_backend_route_test_path]);
  const _tmp$6 = v_collect_unique.val;
  const _p$10 = "desktop_projection_route_contracts";
  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
  const _p$11 = "desktop_route_contract\\(\\s*(desktop_[A-Za-z0-9_]+_endpoint)\\(\\)";
  const _p$12 = "g";
  const v_contract_helpers = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$10, v_route_contracts, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$7, [_p$11, _p$12])]);
  const _tmp$8 = v_collect_unique.val;
  const _p$13 = "api_mooncode_router";
  const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
  const _p$14 = "let\\s+endpoint\\s*=\\s*@mooncode\\.(desktop_[A-Za-z0-9_]+_endpoint)\\(\\)";
  const _p$15 = "g";
  const v_router_helpers = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_p$13, v_router, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$9, [_p$14, _p$15])]);
  const _tmp$10 = v_assert_same_set.val;
  const _p$16 = "desktop_projection_route_contracts";
  const _p$17 = "api_mooncode_router";
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_p$16, v_contract_helpers, _p$17, v_router_helpers]);
  const _tmp$11 = v_assert.val;
  const _p$18 = "mooncode_backend_router_route_contracts";
  const _p$19 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_backend_route_test, "includes", [_p$18]));
  const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$19, () => {
    const _p$20 = "mooncode_backend_route_contract(";
    const _p$21 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_backend_route_test, "includes", [_p$20]));
    return _p$21;
  });
  const _p$20 = "MoonCode backend route contract test must not reintroduce a static route mirror";
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_tmp$12, _p$20]);
  const _tmp$13 = v_assert.val;
  const _p$21 = "\"/api/mooncode";
  const _p$22 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_router, "includes", [_p$21]));
  const _p$23 = "MoonCode router must route by segments and endpoint helpers, not raw /api/mooncode strings";
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [_p$22, _p$23]);
  _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("console"), "log", [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "ok", _1: true }, { _0: "contract_route_count", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_contract_helpers, "length") }, { _0: "router_route_count", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_router_helpers, "length") }], 3)), _M0FP36vectie14moondesk_2dweb6bridge11null__value, 2])]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moondesk_2dweb50validate__mooncode__backend__route__ownership__mjs10initialize({meta: import.meta, "fs": deskImport0["default"], "path": deskImport1["default"], "fileURLToPath": deskImport2["fileURLToPath"]});
