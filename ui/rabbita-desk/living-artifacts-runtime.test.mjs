// Generated from ui/desk-web/living_artifacts_runtime_test_mjs/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "node:assert/strict"
import * as deskImport1 from "node:test"
import * as deskImport2 from "./living-artifacts-runtime.js"
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value4null = () => null;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP36vectie14moondesk_2dweb6bridge7missing = _M0FP36vectie14moondesk_2dweb6bridge6global("undefined");
const _p = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
var _M0FP36vectie14moondesk_2dweb6bridge11null__value = _p;
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi(self, key, args);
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
function _M0FP36vectie14moondesk_2dweb6bridge4text(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(item) ? item : _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [item]);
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
function _M0FP36vectie14moondesk_2dweb37living__artifacts__runtime__test__mjs10initialize(bindings) {
  const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$2 = "living artifact transitions preserve prior state immutably";
  const _p$3 = () => {
    const _p$4 = "one";
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _p$4 }, { _0: "revision", _1: 1 }], 2));
    const _p$5 = "two";
    const v_current = _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$2, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _p$5 }, { _0: "revision", _1: 1 }], 2))]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "livingArtifactTransition");
    const _p$6 = "one";
    const v_next = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [v_current, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _p$6 }, { _0: "revision", _1: 2 }], 2))]);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$7 = (v_item) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "id");
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_next, "map", [_p$7]);
    const _p$8 = "one";
    const _p$9 = "two";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "deepEqual", [_tmp$5, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$8, _p$9])]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_next, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "revision"), 2]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_current, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "revision"), 1]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_p$2, _p$3]);
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$4 = "living artifact bridge messages require the selected isolated artifact";
  const _p$5 = () => {
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "livingArtifactPath");
    const _p$6 = "artifact-one";
    const v_path = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$6]);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "livingArtifactMessage");
    const _p$7 = "moondesk.living-artifact-message.v1";
    const _tmp$6 = { _0: "contract", _1: _p$7 };
    const _p$8 = "ready";
    const _tmp$7 = { _0: "type", _1: _p$8 };
    const _p$9 = "artifact-one";
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, _tmp$7, { _0: "artifact_id", _1: _p$9 }], 3)), v_path]);
    const _p$10 = "ready";
    const _tmp$9 = { _0: "type", _1: _p$10 };
    const _p$11 = "artifact-one";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "deepEqual", [_tmp$8, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$9, { _0: "artifact_id", _1: _p$11 }], 2))]);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "livingArtifactMessage");
    const _p$12 = "moondesk.living-artifact-message.v1";
    const _tmp$12 = { _0: "contract", _1: _p$12 };
    const _p$13 = "ready";
    const _tmp$13 = { _0: "type", _1: _p$13 };
    const _p$14 = "artifact-two";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$12, _tmp$13, { _0: "artifact_id", _1: _p$14 }], 3)), v_path]), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "livingArtifactMessage");
    const _p$15 = "other";
    const _tmp$16 = { _0: "contract", _1: _p$15 };
    const _p$16 = "ready";
    const _tmp$17 = { _0: "type", _1: _p$16 };
    const _p$17 = "artifact-one";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$15, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$16, _tmp$17, { _0: "artifact_id", _1: _p$17 }], 3)), v_path]), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$4, _p$5]);
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$6 = "living artifact commands are allowlisted and bounded";
  const _p$7 = () => {
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "livingArtifactPath");
    const _p$8 = "artifact-one";
    const v_path = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$8]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "livingArtifactMessage");
    const _p$9 = "moondesk.living-artifact-message.v1";
    const _tmp$7 = { _0: "contract", _1: _p$9 };
    const _p$10 = "command";
    const _tmp$8 = { _0: "type", _1: _p$10 };
    const _p$11 = "artifact-one";
    const _tmp$9 = { _0: "artifact_id", _1: _p$11 };
    const _p$12 = "run-code";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$8, _tmp$9, { _0: "command", _1: _p$12 }], 4)), v_path]), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "livingArtifactMessage");
    const _p$13 = "moondesk.living-artifact-message.v1";
    const _tmp$12 = { _0: "contract", _1: _p$13 };
    const _p$14 = "command";
    const _tmp$13 = { _0: "type", _1: _p$14 };
    const _p$15 = "artifact-one";
    const _tmp$14 = { _0: "artifact_id", _1: _p$15 };
    const _p$16 = "add-item";
    const _tmp$15 = { _0: "command", _1: _p$16 };
    const _p$17 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$12, _tmp$13, _tmp$14, _tmp$15, { _0: "label", _1: _p$17 }], 5)), v_path]), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "livingArtifactMessage");
    const _p$18 = "moondesk.living-artifact-message.v1";
    const _tmp$18 = { _0: "contract", _1: _p$18 };
    const _p$19 = "command";
    const _tmp$19 = { _0: "type", _1: _p$19 };
    const _p$20 = "artifact-one";
    const _tmp$20 = { _0: "artifact_id", _1: _p$20 };
    const _p$21 = "toggle-item";
    const _tmp$21 = { _0: "command", _1: _p$21 };
    const _p$22 = "item-one";
    const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$17, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$18, _tmp$19, _tmp$20, _tmp$21, { _0: "item_id", _1: _p$22 }], 5)), v_path]), "command");
    const _p$23 = "toggle-item";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "equal", [_tmp$22, _p$23]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$6, _p$7]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moondesk_2dweb37living__artifacts__runtime__test__mjs10initialize({"assert": deskImport0["default"], "test": deskImport1["default"], "livingArtifactMessage": deskImport2["livingArtifactMessage"], "livingArtifactPath": deskImport2["livingArtifactPath"], "livingArtifactTransition": deskImport2["livingArtifactTransition"]});
