// Generated from ui/desk-web/provider_connection_runtime_test_mjs/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "node:assert/strict"
import * as deskImport1 from "node:test"
import * as deskImport2 from "node:fs"
import * as deskImport3 from "./provider-connection-runtime.js"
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
function _M0FP36vectie14moondesk_2dweb6bridge3add(a, b) {
  if (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(a) || _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(b)) {
    const _p$2 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(a)}${_M0FP36vectie14moondesk_2dweb6bridge4text(b)}`;
    return _p$2;
  } else {
    const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge6number(a) + _M0FP36vectie14moondesk_2dweb6bridge6number(b);
    return _p$2;
  }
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
function _M0FP36vectie14moondesk_2dweb40provider__connection__runtime__test__mjs10initialize(bindings) {
  const _p$2 = () => {
    const _p$3 = "openai.connection.v1";
    const _tmp = { _0: "version", _1: _p$3 };
    const _p$4 = "chat.completions";
    const _tmp$2 = { _0: "api", _1: _p$4 };
    const _p$5 = "https://example.invalid:8443/user/v1";
    const _tmp$3 = { _0: "base_url", _1: _p$5 };
    const _p$6 = "test-only-not-a-live-key";
    const _tmp$4 = { _0: "api_key", _1: _p$6 };
    const _p$7 = "glm-5.3.flash";
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, _tmp$3, _tmp$4, { _0: "model", _1: _p$7 }, { _0: "max_output_tokens", _1: 16384 }], 6));
  };
  const v_fixture = _p$2;
  const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$3 = "generic QR settings preserve the reviewed URL, model, secret and output limit";
  const _p$4 = () => {
    const v_source = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_fixture, []);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseProviderConnection"), [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_source])]), v_source]);
    const v_request = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "providerConnectionRequest"), [v_source]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_request, "method");
    const _p$5 = "POST";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "equal", [_tmp$3, _p$5]);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_request, "credentials");
    const _p$6 = "same-origin";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "equal", [_tmp$5, _p$6]);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_request, "redirect");
    const _p$7 = "error";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "equal", [_tmp$7, _p$7]);
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_request, "cache");
    const _p$8 = "no-store";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "equal", [_tmp$9, _p$8]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_request, "body")]), v_source]);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "connectionPreview"), [v_source])]), "includes", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "api_key")]));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "ok", [_p$9]);
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseProviderConnection");
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
    const object_1090 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_1090, v_source]);
    const _p$10 = "<script>run()</script>";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_1090, "script", _p$10);
    const _p$11 = "https://other.invalid";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_1090, "redirect_url", _p$11);
    const v_extra = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "stringify", [object_1090])]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [v_extra, v_source]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_p$3, _p$4]);
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$5 = "malformed and credential-bearing URLs cannot become connection requests";
  const _p$6 = () => {
    const _p$7 = "other";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "version", _1: _p$7 }], 1));
    const _p$8 = "responses";
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "api", _1: _p$8 }], 1));
    const _p$9 = "api-key-record-id";
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "api_key", _1: _p$9 }], 1));
    const _p$10 = "key\nheader";
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "api_key", _1: _p$10 }], 1));
    const _p$11 = "";
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "api_key", _1: _p$11 }], 1));
    const _p$12 = "x";
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "api_key", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(_p$12, "repeat", [513]) }], 1));
    const _p$13 = "";
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "model", _1: _p$13 }], 1));
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "max_output_tokens", _1: 0 }], 1));
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "max_output_tokens", _1: 131073 }], 1));
    const _p$14 = "http://public.example/v1";
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "base_url", _1: _p$14 }], 1));
    const _p$15 = "https://user:secret@example.com/v1";
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "base_url", _1: _p$15 }], 1));
    const _p$16 = "https://example.com/v1?key=secret";
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "base_url", _1: _p$16 }], 1));
    const _p$17 = "https://example.com/v1#key";
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "base_url", _1: _p$17 }], 1));
    const _p$18 = "https://example.com/v1/chat/completions";
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "base_url", _1: _p$18 }], 1));
    const _p$19 = "http://127.0.0.1.evil/v1";
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, _tmp$14, _tmp$15, _tmp$16, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "base_url", _1: _p$19 }], 1))]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$17 = 0;
    while (true) {
      const _ = _tmp$17;
      if (_ < _bind$2) {
        const item_1307 = _bind$3[_];
        const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$20 = () => {
          const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "providerConnectionRequest");
          const object_1913 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_1913, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_fixture, [])]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_1913, item_1307]);
          return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$19, [object_1913]);
        };
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$18, "throws", [_p$20]);
        _tmp$17 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$20 = () => {
      const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseProviderConnection");
      const _p$21 = "x";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$19, [_M0FP36vectie14moondesk_2dweb6bridge4call(_p$21, "repeat", [8193])]);
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$18, "throws", [_p$20]);
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$21 = () => {
      const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseProviderConnection");
      const _p$22 = "{broken-private-value";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$20, [_p$22]);
    };
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$22 = "Invalid connection settings";
    const _p$23 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$19, "throws", [_p$21, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$20, [_p$22, _p$23])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$5, _p$6]);
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$7 = "an image without a QR cannot import or transmit a connection";
  const _p$8 = () => {
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "decodeProviderConnection");
    const _tmp$6 = { _0: "width", _1: 64 };
    const _tmp$7 = { _0: "height", _1: 64 };
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("Uint8ClampedArray");
    const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge6number(64) * _M0FP36vectie14moondesk_2dweb6bridge6number(64);
    const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge6number(_p$9) * _M0FP36vectie14moondesk_2dweb6bridge6number(4);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, _tmp$7, { _0: "data", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$8, [_p$10]), "fill", [255]) }], 3))]), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$7, _p$8]);
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$9 = "MoonBit MaaS QR decodes into the same generic connection settings";
  const _p$10 = () => {
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "readFileSync");
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("URL");
    const _p$11 = "./fixtures/openai-connection-qr.json";
    const v_fixture$2 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "parse", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$7, [_p$11, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "meta"), "url")])])]);
    const v_scale = 5;
    const v_quiet = 4;
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_fixture$2, "modules"), "length");
    const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_quiet) * _M0FP36vectie14moondesk_2dweb6bridge6number(2);
    const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$8, _p$12)) * _M0FP36vectie14moondesk_2dweb6bridge6number(v_scale);
    const v_width = _p$13;
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("Uint8ClampedArray");
    const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_width) * _M0FP36vectie14moondesk_2dweb6bridge6number(v_width);
    const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge6number(_p$14) * _M0FP36vectie14moondesk_2dweb6bridge6number(4);
    const v_data = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$9, [_p$15]), "fill", [255]);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_fixture$2, "modules");
    const _p$16 = (v_row, v_y) => {
      const _p$17 = (v_black, v_x) => {
        const _p$18 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_black);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$18)) {
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        }
        let v_dy = 0;
        while (true) {
          const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_dy, v_scale, "<");
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$19)) {
            let v_dx = 0;
            while (true) {
              const _p$20 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_dx, v_scale, "<");
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$20)) {
                const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3add(v_y, v_quiet)) * _M0FP36vectie14moondesk_2dweb6bridge6number(v_scale);
                const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3add(_p$21, v_dy)) * _M0FP36vectie14moondesk_2dweb6bridge6number(v_width);
                const _p$23 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3add(v_x, v_quiet)) * _M0FP36vectie14moondesk_2dweb6bridge6number(v_scale);
                const _p$24 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3add(_p$22, _p$23), v_dx)) * _M0FP36vectie14moondesk_2dweb6bridge6number(4);
                const v_offset = _p$24;
                _M0FP36vectie14moondesk_2dweb6bridge3put(v_data, _M0FP36vectie14moondesk_2dweb6bridge4text(v_offset), _M0FP36vectie14moondesk_2dweb6bridge3put(v_data, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_offset, 1)), _M0FP36vectie14moondesk_2dweb6bridge3put(v_data, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_offset, 2)), 0)));
                v_dx = _M0FP36vectie14moondesk_2dweb6bridge3add(v_dx, 1);
                v_dx;
                continue;
              } else {
                break;
              }
            }
            v_dy = _M0FP36vectie14moondesk_2dweb6bridge3add(v_dy, 1);
            v_dy;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moondesk_2dweb6bridge4call(v_row, "forEach", [_p$17]);
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "forEach", [_p$16]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "decodeProviderConnection"), [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "data", _1: v_data }, { _0: "width", _1: v_width }, { _0: "height", _1: v_width }], 3))]), _M0FP36vectie14moondesk_2dweb6bridge3get(v_fixture$2, "settings")]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$9, _p$10]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moondesk_2dweb40provider__connection__runtime__test__mjs10initialize({meta: import.meta, "assert": deskImport0["default"], "test": deskImport1["default"], "readFileSync": deskImport2["readFileSync"], "parseProviderConnection": deskImport3["parseProviderConnection"], "connectionPreview": deskImport3["connectionPreview"], "providerConnectionRequest": deskImport3["providerConnectionRequest"], "decodeProviderConnection": deskImport3["decodeProviderConnection"]});
