// Generated from ui/desk-web/verify_maturity_manifests_test_mjs/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "node:assert/strict"
import * as deskImport1 from "node:test"
import * as deskImport2 from "./verify_maturity_manifests.mjs"
function _M0TPC13ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP36vectie14moondesk_2dweb6bridge7missing = _M0FP36vectie14moondesk_2dweb6bridge6global("undefined");
function _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x) {
  return new _M0TPC13ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi(self, key, args);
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
function _M0FP36vectie14moondesk_2dweb38verify__maturity__manifests__test__mjs10initialize(bindings) {
  const v_capability_manifest = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p = (v_capability) => {
    const _p$2 = "moonsuite-capability-maturity.v1";
    const _tmp = { _0: "contract", _1: _p$2 };
    const _p$3 = "fixture";
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, { _0: "product", _1: _p$3 }, { _0: "stages", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "maturityStages") }, { _0: "capabilities", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([v_capability]) }], 4));
  };
  v_capability_manifest.val = _p;
  const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$2 = "available capabilities require release qualification";
  const _p$3 = () => {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "validateCapabilityManifest");
    const _tmp$3 = v_capability_manifest.val;
    const _p$4 = "paper-feature";
    const _tmp$4 = { _0: "id", _1: _p$4 };
    const _p$5 = "fixture";
    const _tmp$5 = { _0: "owner", _1: _p$5 };
    const _p$6 = "implemented";
    const _tmp$6 = { _0: "stage", _1: _p$6 };
    const _p$7 = "available";
    const _tmp$7 = { _0: "availability", _1: _p$7 };
    const _p$8 = "implementation";
    const _tmp$8 = { _0: "kind", _1: _p$8 };
    const _p$9 = "fixture build";
    const v_errors = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, _tmp$6, _tmp$7, { _0: "evidence", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, { _0: "command", _1: _p$9 }], 2))]) }, { _0: "blockers", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) }], 6))])]);
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$10 = (v_error) => {
      const _p$11 = "cannot be available";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(v_error, "includes", [_p$11]);
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "ok", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_errors, "some", [_p$10])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_p$2, _p$3]);
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$4 = "integrated capabilities require both test and integration evidence";
  const _p$5 = () => {
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "validateCapabilityManifest");
    const _tmp$4 = v_capability_manifest.val;
    const _p$6 = "partly-integrated";
    const _tmp$5 = { _0: "id", _1: _p$6 };
    const _p$7 = "fixture";
    const _tmp$6 = { _0: "owner", _1: _p$7 };
    const _p$8 = "integrated";
    const _tmp$7 = { _0: "stage", _1: _p$8 };
    const _p$9 = "internal";
    const _tmp$8 = { _0: "availability", _1: _p$9 };
    const _p$10 = "test";
    const _tmp$9 = { _0: "kind", _1: _p$10 };
    const _p$11 = "fixture test";
    const v_errors = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, _tmp$7, _tmp$8, { _0: "evidence", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$9, { _0: "command", _1: _p$11 }], 2))]) }, { _0: "blockers", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) }], 6))])]);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$12 = (v_error) => {
      const _p$13 = "integration evidence";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(v_error, "includes", [_p$13]);
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "ok", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_errors, "some", [_p$12])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$4, _p$5]);
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$6 = "CI checkout declarations must match the integration manifest";
  const _p$7 = () => {
    const _p$8 = "moonsuite-integration.v1";
    const _tmp$4 = { _0: "contract", _1: _p$8 };
    const _p$9 = "full-commit-sha";
    const _tmp$5 = { _0: "release_ref_policy", _1: _p$9 };
    const _p$10 = "moonclaw";
    const _tmp$6 = { _0: "id", _1: _p$10 };
    const _p$11 = "vectie/moonclaw";
    const _tmp$7 = { _0: "repository", _1: _p$11 };
    const _p$12 = "main";
    const _tmp$8 = { _0: "ref", _1: _p$12 };
    const _p$13 = "_integration/moonclaw";
    const _tmp$9 = { _0: "checkout_path", _1: _p$13 };
    const _p$14 = "MOONCLAW_ROOT";
    const _tmp$10 = { _0: "root_env", _1: _p$14 };
    const _p$15 = "vectie/moonclaw";
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, { _0: "module", _1: _p$15 }], 6));
    const _p$16 = "moonbook";
    const _tmp$12 = { _0: "id", _1: _p$16 };
    const _p$17 = "vectie/moonbook";
    const _tmp$13 = { _0: "repository", _1: _p$17 };
    const _p$18 = "main";
    const _tmp$14 = { _0: "ref", _1: _p$18 };
    const _p$19 = "_integration/moonbook";
    const _tmp$15 = { _0: "checkout_path", _1: _p$19 };
    const _p$20 = "MOONBOOK_ROOT";
    const _tmp$16 = { _0: "root_env", _1: _p$20 };
    const _p$21 = "vectie/moonbook";
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$12, _tmp$13, _tmp$14, _tmp$15, _tmp$16, { _0: "module", _1: _p$21 }], 6));
    const _p$22 = "moontown";
    const _tmp$18 = { _0: "id", _1: _p$22 };
    const _p$23 = "vectie/moontown";
    const _tmp$19 = { _0: "repository", _1: _p$23 };
    const _p$24 = "main";
    const _tmp$20 = { _0: "ref", _1: _p$24 };
    const _p$25 = "_integration/moontown";
    const _tmp$21 = { _0: "checkout_path", _1: _p$25 };
    const _p$26 = "MOONTOWN_ROOT";
    const _tmp$22 = { _0: "root_env", _1: _p$26 };
    const _p$27 = "vectie/moontown";
    const v_manifest = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, { _0: "repositories", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$11, _tmp$17, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$18, _tmp$19, _tmp$20, _tmp$21, _tmp$22, { _0: "module", _1: _p$27 }], 6))]) }], 3));
    const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "validateIntegrationManifest");
    const _p$28 = "repository: vectie/moonclaw";
    const v_errors = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$23, [v_manifest, _p$28]);
    const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$29 = (v_error) => {
      const _p$30 = "moonbook";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(v_error, "includes", [_p$30]);
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$24, "ok", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_errors, "some", [_p$29])]);
    const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$30 = (v_error) => {
      const _p$31 = "CI ref differs";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(v_error, "includes", [_p$31]);
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$25, "ok", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_errors, "some", [_p$30])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$6, _p$7]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moondesk_2dweb38verify__maturity__manifests__test__mjs10initialize({"assert": deskImport0["default"], "test": deskImport1["default"], "maturityStages": deskImport2["maturityStages"], "validateCapabilityManifest": deskImport2["validateCapabilityManifest"], "validateIntegrationManifest": deskImport2["validateIntegrationManifest"]});
