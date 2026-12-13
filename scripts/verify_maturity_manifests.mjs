// Generated from ui/desk-web/verify_maturity_manifests_mjs/module.mbt by scripts/build-web.mbtx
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
function _M0FP36vectie14moondesk_2dweb6bridge8or__else(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge7present(item) ? item : f();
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
function _M0FP36vectie14moondesk_2dweb32verify__maturity__manifests__mjs10initialize(bindings) {
  const v_maturity_stages = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_availability_stages = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_evidence_stages = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_require_value = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_rank = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_validate_capability_manifest = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_validate_integration_manifest = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_load_json = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_verify_repository_manifests = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p = (v_condition, v_message, v_errors) => {
    const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_condition);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_errors, "push", [v_message]);
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_require_value.val = _p;
  const _p$2 = (v_stage) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_maturity_stages.val, "indexOf", [v_stage]);
  v_rank.val = _p$2;
  const _p$3 = (v_manifest) => {
    const v_errors = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const _tmp = v_require_value.val;
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_manifest, "contract");
    const _p$4 = "moonsuite-capability-maturity.v1";
    const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$4);
    const _p$6 = "capability manifest contract must be moonsuite-capability-maturity.v1";
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_p$5, _p$6, v_errors]);
    const _tmp$3 = v_require_value.val;
    const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_manifest, "stages")]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_maturity_stages.val]));
    const _p$8 = "capability stages must use the canonical ordered maturity ladder";
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$7, _p$8, v_errors]);
    const _tmp$4 = v_require_value.val;
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_manifest, "capabilities")]), () => {
      const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_manifest, "capabilities"), "length"), 0, ">");
      return _p$9;
    });
    const _p$9 = "capability manifest must contain capabilities";
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_tmp$5, _p$9, v_errors]);
    const v_ids = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Set"), []);
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge8or__else(_M0FP36vectie14moondesk_2dweb6bridge3get(v_manifest, "capabilities"), () => _M0FP36vectie14moondesk_2dweb6bridge4list([])));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$6 = 0;
    while (true) {
      const _ = _tmp$6;
      if (_ < _bind$2) {
        const item_1366 = _bind$3[_];
        const _p$10 = `capability ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge8or__else(_M0FP36vectie14moondesk_2dweb6bridge3get(item_1366, "id"), () => {
          const _p$11 = "<missing>";
          return _p$11;
        }))}`;
        const v_prefix = _p$10;
        const _tmp$7 = v_require_value.val;
        const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge4kind(_M0FP36vectie14moondesk_2dweb6bridge3get(item_1366, "id"));
        const _p$12 = "string";
        const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_p$11, _p$12);
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$13, () => {
          const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$14 = "^[a-z0-9]+(?:-[a-z0-9]+)*$";
          const _p$15 = "";
          return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$9, [_p$14, _p$15]), "test", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_1366, "id")]);
        });
        const _p$14 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_prefix)} must have a kebab-case id`;
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_tmp$8, _p$14, v_errors]);
        const _tmp$9 = v_require_value.val;
        const _p$15 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_ids, "has", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_1366, "id")]));
        const _p$16 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_prefix)} is duplicated`;
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$15, _p$16, v_errors]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_ids, "add", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_1366, "id")]);
        const _tmp$10 = v_require_value.val;
        const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge4kind(_M0FP36vectie14moondesk_2dweb6bridge3get(item_1366, "owner"));
        const _p$18 = "string";
        const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_p$17, _p$18);
        const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$19, () => {
          const _p$20 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_1366, "owner"), "length"), 0, ">");
          return _p$20;
        });
        const _p$20 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_prefix)} must name an owner`;
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_tmp$11, _p$20, v_errors]);
        const _tmp$12 = v_require_value.val;
        const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_rank.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(item_1366, "stage")]), 0, ">=");
        const _p$22 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_prefix)} has an unknown stage`;
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [_p$21, _p$22, v_errors]);
        const _tmp$13 = v_require_value.val;
        const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "hasOwn", [v_availability_stages.val, _M0FP36vectie14moondesk_2dweb6bridge3get(item_1366, "availability")]);
        const _p$23 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_prefix)} has an unknown availability`;
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [_tmp$14, _p$23, v_errors]);
        const _tmp$15 = v_require_value.val;
        const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_1366, "evidence")]);
        const _p$24 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_prefix)} evidence must be an array`;
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$15, [_tmp$16, _p$24, v_errors]);
        const _tmp$17 = v_require_value.val;
        const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_1366, "blockers")]);
        const _p$25 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_prefix)} blockers must be an array`;
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$17, [_tmp$18, _p$25, v_errors]);
        const v_minimum_stage = _M0FP36vectie14moondesk_2dweb6bridge3get(v_availability_stages.val, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_1366, "availability")));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_minimum_stage)) {
          const _tmp$19 = v_require_value.val;
          const _p$26 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_rank.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(item_1366, "stage")]), _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_rank.val, [v_minimum_stage]), ">=");
          const _p$27 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_prefix)} cannot be ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_1366, "availability"))} at stage ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_1366, "stage"))}`;
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$19, [_p$26, _p$27, v_errors]);
        }
        const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge6global("Set");
        const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge8or__else(_M0FP36vectie14moondesk_2dweb6bridge3get(item_1366, "evidence"), () => _M0FP36vectie14moondesk_2dweb6bridge4list([]));
        const _p$26 = (v_entry) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_entry, "kind");
        const v_evidence_kinds = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$19, [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$20, "map", [_p$26])]);
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "entries", [v_evidence_stages.val]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$21 = 0;
        while (true) {
          const _$2 = _tmp$21;
          if (_$2 < _bind$5) {
            const item_2782 = _bind$6[_$2];
            const v_stage = _M0FP36vectie14moondesk_2dweb6bridge3get(item_2782, "0");
            const v_evidence_kind = _M0FP36vectie14moondesk_2dweb6bridge3get(item_2782, "1");
            const _p$27 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_rank.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(item_1366, "stage")]), _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_rank.val, [v_stage]), ">=");
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$27)) {
              const _tmp$22 = v_require_value.val;
              const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_evidence_kinds, "has", [v_evidence_kind]);
              const _p$28 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_prefix)} at stage ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_1366, "stage"))} requires ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_evidence_kind)} evidence`;
              _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$22, [_tmp$23, _p$28, v_errors]);
            }
            _tmp$21 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge8or__else(_M0FP36vectie14moondesk_2dweb6bridge3get(item_1366, "evidence"), () => _M0FP36vectie14moondesk_2dweb6bridge4list([])));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$22 = 0;
        while (true) {
          const _$2 = _tmp$22;
          if (_$2 < _bind$8) {
            const item_3102 = _bind$9[_$2];
            const _tmp$23 = v_require_value.val;
            const _p$27 = _M0FP36vectie14moondesk_2dweb6bridge4kind(_M0FP36vectie14moondesk_2dweb6bridge3get(item_3102, "command"));
            const _p$28 = "string";
            const _p$29 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_p$27, _p$28);
            const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$29, () => {
              const _p$30 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_3102, "command"), "length"), 0, ">");
              return _p$30;
            });
            const _p$30 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_prefix)} contains evidence without a command`;
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$23, [_tmp$24, _p$30, v_errors]);
            _tmp$22 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$6 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return v_errors;
  };
  v_validate_capability_manifest.val = _p$3;
  const _p$4 = (v_manifest, v_workflow_text) => {
    const v_errors = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const _tmp = v_require_value.val;
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_manifest, "contract");
    const _p$5 = "moonsuite-integration.v1";
    const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$5);
    const _p$7 = "integration manifest contract must be moonsuite-integration.v1";
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_p$6, _p$7, v_errors]);
    const _tmp$3 = v_require_value.val;
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_manifest, "release_ref_policy");
    const _p$8 = "full-commit-sha";
    const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$8);
    const _p$10 = "release integration refs must require full commit SHAs";
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$9, _p$10, v_errors]);
    const _tmp$5 = v_require_value.val;
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_manifest, "repositories")]), () => {
      const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_manifest, "repositories"), "length"), 0, ">");
      return _p$11;
    });
    const _p$11 = "integration manifest must contain repositories";
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_tmp$6, _p$11, v_errors]);
    const v_ids = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Set"), []);
    const v_roots = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Set"), []);
    const v_paths = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Set"), []);
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge8or__else(_M0FP36vectie14moondesk_2dweb6bridge3get(v_manifest, "repositories"), () => _M0FP36vectie14moondesk_2dweb6bridge4list([])));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$7 = 0;
    while (true) {
      const _ = _tmp$7;
      if (_ < _bind$2) {
        const item_4004 = _bind$3[_];
        const _p$12 = `integration repository ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge8or__else(_M0FP36vectie14moondesk_2dweb6bridge3get(item_4004, "id"), () => {
          const _p$13 = "<missing>";
          return _p$13;
        }))}`;
        const v_prefix = _p$12;
        const _tmp$8 = v_require_value.val;
        const _p$13 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_ids, "has", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_4004, "id")]));
        const _p$14 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_prefix)} is duplicated`;
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_p$13, _p$14, v_errors]);
        const _tmp$9 = v_require_value.val;
        const _p$15 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_roots, "has", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_4004, "root_env")]));
        const _p$16 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_prefix)} reuses a root variable`;
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$15, _p$16, v_errors]);
        const _tmp$10 = v_require_value.val;
        const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_paths, "has", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_4004, "checkout_path")]));
        const _p$18 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_prefix)} reuses a checkout path`;
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_p$17, _p$18, v_errors]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_ids, "add", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_4004, "id")]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_roots, "add", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_4004, "root_env")]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_paths, "add", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_4004, "checkout_path")]);
        const _p$19 = "repository";
        const _p$20 = "ref";
        const _p$21 = "checkout_path";
        const _p$22 = "root_env";
        const _p$23 = "module";
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$19, _p$20, _p$21, _p$22, _p$23]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$11 = 0;
        while (true) {
          const _$2 = _tmp$11;
          if (_$2 < _bind$5) {
            const item_4527 = _bind$6[_$2];
            const _tmp$12 = v_require_value.val;
            const _p$24 = _M0FP36vectie14moondesk_2dweb6bridge4kind(_M0FP36vectie14moondesk_2dweb6bridge3get(item_4004, _M0FP36vectie14moondesk_2dweb6bridge4text(item_4527)));
            const _p$25 = "string";
            const _p$26 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_p$24, _p$25);
            const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$26, () => {
              const _p$27 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_4004, _M0FP36vectie14moondesk_2dweb6bridge4text(item_4527)), "length"), 0, ">");
              return _p$27;
            });
            const _p$27 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_prefix)} must define ${_M0FP36vectie14moondesk_2dweb6bridge4text(item_4527)}`;
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [_tmp$13, _p$27, v_errors]);
            _tmp$11 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$24 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_workflow_text, _M0FP36vectie14moondesk_2dweb6bridge7missing);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$24)) {
          const _tmp$12 = v_require_value.val;
          const _p$25 = `repository: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_4004, "repository"))}`;
          const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_workflow_text, "includes", [_p$25]);
          const _p$26 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_prefix)} is missing from CI checkout steps`;
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [_tmp$13, _p$26, v_errors]);
          const _tmp$14 = v_require_value.val;
          const _p$27 = `ref: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_4004, "ref"))}`;
          const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_workflow_text, "includes", [_p$27]);
          const _p$28 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_prefix)} CI ref differs from the manifest`;
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$14, [_tmp$15, _p$28, v_errors]);
          const _tmp$16 = v_require_value.val;
          const _p$29 = `path: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_4004, "checkout_path"))}`;
          const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_workflow_text, "includes", [_p$29]);
          const _p$30 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_prefix)} CI checkout path differs from the manifest`;
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$16, [_tmp$17, _p$30, v_errors]);
          const _tmp$18 = v_require_value.val;
          const _p$31 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_4004, "root_env"))}:`;
          const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_workflow_text, "includes", [_p$31]);
          const _p$32 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_prefix)} root variable is not supplied to CI validation`;
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$18, [_tmp$19, _p$32, v_errors]);
        }
        _tmp$7 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$12 = "moonclaw";
    const _p$13 = "moonbook";
    const _p$14 = "moontown";
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$12, _p$13, _p$14]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$8 = 0;
    while (true) {
      const _ = _tmp$8;
      if (_ < _bind$5) {
        const item_5502 = _bind$6[_];
        const _tmp$9 = v_require_value.val;
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_ids, "has", [item_5502]);
        const _p$15 = `integration manifest is missing ${_M0FP36vectie14moondesk_2dweb6bridge4text(item_5502)}`;
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_tmp$10, _p$15, v_errors]);
        _tmp$8 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return v_errors;
  };
  v_validate_integration_manifest.val = _p$4;
  const _p$5 = (v_filename) => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "fs");
    const _p$6 = "utf8";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "parse", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "readFileSync", [v_filename, _p$6])]);
  };
  v_load_json.val = _p$5;
  const _p$6 = (v_repository_root) => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path");
    const _p$7 = "config/capability-maturity.json";
    const v_capability_path = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "join", [v_repository_root, _p$7]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path");
    const _p$8 = "config/moonsuite-integration.json";
    const v_integration_path = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "join", [v_repository_root, _p$8]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path");
    const _p$9 = ".github/workflows/ci.yml";
    const v_workflow_path = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "join", [v_repository_root, _p$9]);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_validate_capability_manifest.val, [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_load_json.val, [v_capability_path])])]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
    const _tmp$6 = v_validate_integration_manifest.val;
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_load_json.val, [v_integration_path]);
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "fs");
    const _p$10 = "utf8";
    const v_errors = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "from", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_tmp$7, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "readFileSync", [v_workflow_path, _p$10])])])]));
    const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_errors, "length"), 0, ">");
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$11)) {
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$12 = (v_error) => {
        const _p$13 = `- ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_error)}`;
        return _p$13;
      };
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_errors, "map", [_p$12]);
      const _p$13 = "\n";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$9, [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "join", [_p$13])]));
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_verify_repository_manifests.val = _p$6;
  const _p$7 = "declared";
  const _p$8 = "implemented";
  const _p$9 = "component_tested";
  const _p$10 = "integrated";
  const _p$11 = "journey_proved";
  const _p$12 = "packaged";
  const _p$13 = "release_qualified";
  v_maturity_stages.val = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$7, _p$8, _p$9, _p$10, _p$11, _p$12, _p$13]);
  const _p$14 = "declared";
  const _tmp = { _0: "hidden", _1: _p$14 };
  const _p$15 = "implemented";
  const _tmp$2 = { _0: "internal", _1: _p$15 };
  const _p$16 = "packaged";
  const _tmp$3 = { _0: "preview", _1: _p$16 };
  const _p$17 = "release_qualified";
  v_availability_stages.val = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, _tmp$3, { _0: "available", _1: _p$17 }], 4));
  const _p$18 = "test";
  const _tmp$4 = { _0: "component_tested", _1: _p$18 };
  const _p$19 = "integration";
  const _tmp$5 = { _0: "integrated", _1: _p$19 };
  const _p$20 = "journey";
  const _tmp$6 = { _0: "journey_proved", _1: _p$20 };
  const _p$21 = "package";
  const _tmp$7 = { _0: "packaged", _1: _p$21 };
  const _p$22 = "release";
  v_evidence_stages.val = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, _tmp$6, _tmp$7, { _0: "release_qualified", _1: _p$22 }], 5));
  const v_current_file = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "fileURLToPath"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "meta"), "url")]);
  let v_invoked_file;
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("process"), "argv"), _M0FP36vectie14moondesk_2dweb6bridge4text(1)))) {
    v_invoked_file = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path"), "resolve", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("process"), "argv"), _M0FP36vectie14moondesk_2dweb6bridge4text(1))]);
  } else {
    const _p$23 = "";
    v_invoked_file = _p$23;
  }
  const _p$23 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "pathToFileURL"), [v_invoked_file]), "href"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "pathToFileURL"), [v_current_file]), "href"));
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$23)) {
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path");
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path"), "dirname", [v_current_file]);
    const _p$24 = "..";
    const v_repository_root = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "resolve", [_tmp$9, _p$24]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_verify_repository_manifests.val, [v_repository_root]);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6global("console");
    const _p$25 = "MoonSuite maturity and integration manifests passed.";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "log", [_p$25]);
  }
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "maturityStages", _1: v_maturity_stages.val }, { _0: "validateCapabilityManifest", _1: v_validate_capability_manifest.val }, { _0: "validateIntegrationManifest", _1: v_validate_integration_manifest.val }, { _0: "loadJson", _1: v_load_json.val }, { _0: "verifyRepositoryManifests", _1: v_verify_repository_manifests.val }], 5));
}

const deskModule = _M0FP36vectie14moondesk_2dweb32verify__maturity__manifests__mjs10initialize({meta: import.meta, "fs": deskImport0["default"], "path": deskImport1["default"], "fileURLToPath": deskImport2["fileURLToPath"], "pathToFileURL": deskImport2["pathToFileURL"]});
export const maturityStages = deskModule["maturityStages"];
export const validateCapabilityManifest = deskModule["validateCapabilityManifest"];
export const validateIntegrationManifest = deskModule["validateIntegrationManifest"];
export const loadJson = deskModule["loadJson"];
export const verifyRepositoryManifests = deskModule["verifyRepositoryManifests"];
