// Generated from ui/desk-web/source_code_outline_test_mjs/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "node:test"
import * as deskImport1 from "node:assert/strict"
import * as deskImport2 from "node:fs"
import * as deskImport3 from "./source-code-outline.js"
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
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP36vectie14moondesk_2dweb6bridge7missing = _M0FP36vectie14moondesk_2dweb6bridge6global("undefined");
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuedE(self, args) {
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
function _M0FP36vectie14moondesk_2dweb6bridge6number(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(item) ? item : _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuedE(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [item]);
}
function _M0FP36vectie14moondesk_2dweb6bridge5equal(a, b) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(a) && _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(b) ? _M0FP36vectie14moondesk_2dweb6bridge6number(a) === _M0FP36vectie14moondesk_2dweb6bridge6number(b) : _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValuebE(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "is", [a, b]);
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
function _M0FP36vectie14moondesk_2dweb32source__code__outline__test__mjs10initialize(bindings) {
  const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p = "MoonBit declarations retain exact UTF-16 coordinates in CRLF drafts";
  const _p$2 = () => {
    const _p$3 = "// 🌙\r\n///|\r\npub fn Cat::jump() {}\r\nstruct Cat {}\r\nlet value = 1";
    const v_text = _p$3;
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "codeOutline");
    const _p$4 = "MoonBit";
    const group_344 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [v_text, _p$4]);
    const v_entries = _M0FP36vectie14moondesk_2dweb6bridge3get(group_344, "entries");
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$5 = (v_x) => _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_x, "name"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_x, "line"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_x, "column")]);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_entries, "map", [_p$5]);
    const _p$6 = "Cat::jump";
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$6, 3, 8]);
    const _p$7 = "Cat";
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$7, 4, 8]);
    const _p$8 = "value";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "deepEqual", [_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$5, _tmp$6, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$8, 5, 5])])]);
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_entries);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$7 = 0;
    while (true) {
      const _ = _tmp$7;
      if (_ < _bind$2) {
        const item_507 = _bind$3[_];
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_507, "start"), _M0FP36vectie14moondesk_2dweb6bridge3get(item_507, "end")]), _M0FP36vectie14moondesk_2dweb6bridge3get(item_507, "name")]);
        _tmp$7 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_p, _p$2]);
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$3 = "JS and TS declarations omit multiline comments, strings and template literals";
  const _p$4 = () => {
    const _p$5 = "/*\nfunction fake() {}\n*/\nconst text = `\nclass Hidden {}\n`;\nexport async function real() {}\nexport interface Shape {}\nexport type Alias = Shape";
    const v_text = _p$5;
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "codeOutline");
    const _p$6 = "TypeScript";
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [v_text, _p$6]), "entries");
    const _p$7 = (v_x) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_x, "name");
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "map", [_p$7]);
    const _p$8 = "text";
    const _p$9 = "real";
    const _p$10 = "Shape";
    const _p$11 = "Alias";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "deepEqual", [_tmp$6, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$8, _p$9, _p$10, _p$11])]);
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "codeOutline");
    const _p$12 = "function* generate() {}";
    const _p$13 = "JavaScript";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_p$12, _p$13]), "entries"), "length"), 0]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$3, _p$4]);
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$5 = "Python async and nested definitions skip multiline docstrings";
  const _p$6 = () => {
    const _p$7 = "\"\"\"\ndef hidden():\n\"\"\"\nclass Public:\n  async def run(self):\n    pass\n# class Hidden:\n";
    const v_text = _p$7;
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "codeOutline");
    const _p$8 = "Python";
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [v_text, _p$8]), "entries");
    const _p$9 = (v_x) => _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_x, "name"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_x, "line")]);
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "map", [_p$9]);
    const _p$10 = "Public";
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$10, 4]);
    const _p$11 = "run";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "deepEqual", [_tmp$7, _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$8, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$11, 5])])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$5, _p$6]);
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$7 = "unterminated Python multiline data never creates later declarations";
  const _p$8 = () => {
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "codeOutline");
    const _p$9 = "\"\"\"unterminated\ndef hidden(): pass";
    const _p$10 = "Python";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$9, _p$10]), "entries"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$7, _p$8]);
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$9 = "unsupported and oversized documents are explicit";
  const _p$10 = () => {
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "codeOutline");
    const _p$11 = "# Heading";
    const _p$12 = "Markdown";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$11, _p$12]), "supported"), false]);
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "codeOutline");
    const _p$13 = "x";
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge4call(_p$13, "repeat", [120001]);
    const _p$14 = "MoonBit";
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_tmp$10, _p$14]), "unavailable");
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$15 = "120,000";
    const _p$16 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "match", [_tmp$11, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$12, [_p$15, _p$16])]);
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "codeOutline");
    const _p$17 = "";
    const _p$18 = "MoonBit";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$14, [_p$17, _p$18]), "entries"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_p$9, _p$10]);
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$11 = "JS regex quotes, escapes, classes and flags do not consume later code";
  const _p$12 = () => {
    const v_entries = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _p$13 = "const quote = /\"/;\nfunction real() {}\nconst pattern = /[\"'`/]+\\/x/giu;\nclass After {}\nfunction choose() { return /`/ }\nfunction final() {}";
    const v_text = _p$13;
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "codeOutline");
    const _p$14 = "JavaScript";
    v_entries.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [v_text, _p$14]), "entries");
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$9 = v_entries.val;
    const _p$15 = (v_x) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_x, "name");
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "map", [_p$15]);
    const _p$16 = "quote";
    const _p$17 = "real";
    const _p$18 = "pattern";
    const _p$19 = "After";
    const _p$20 = "choose";
    const _p$21 = "final";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "deepEqual", [_tmp$10, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$16, _p$17, _p$18, _p$19, _p$20, _p$21])]);
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_entries.val);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$11 = 0;
    while (true) {
      const _ = _tmp$11;
      if (_ < _bind$2) {
        const item_2254 = _bind$3[_];
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_2254, "start"), _M0FP36vectie14moondesk_2dweb6bridge3get(item_2254, "end")]), _M0FP36vectie14moondesk_2dweb6bridge3get(item_2254, "name")]);
        _tmp$11 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$11, _p$12]);
  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$13 = "division, division assignment and regex expressions coexist in TS";
  const _p$14 = () => {
    const _p$15 = "const ratio = total / count;\nlet other = 2 / 4 / 8;\nother /= 2;\nconst pick = ratio ? /\"/ : /`/;\nfunction tail() {}";
    const v_text = _p$15;
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "codeOutline");
    const _p$16 = "TypeScript";
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [v_text, _p$16]), "entries");
    const _p$17 = (v_x) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_x, "name");
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "map", [_p$17]);
    const _p$18 = "ratio";
    const _p$19 = "other";
    const _p$20 = "pick";
    const _p$21 = "tail";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "deepEqual", [_tmp$11, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$18, _p$19, _p$20, _p$21])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$13, _p$14]);
  const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$15 = "unfinished JS regex or ordinary string recovers at the next line";
  const _p$16 = () => {
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "codeOutline");
    const _p$17 = "const pattern = /[\"\nfunction following() {}";
    const _p$18 = "JavaScript";
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_p$17, _p$18]), "entries");
    const _p$19 = (v_x) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_x, "name");
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "map", [_p$19]);
    const _p$20 = "pattern";
    const _p$21 = "following";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "deepEqual", [_tmp$12, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$20, _p$21])]);
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "codeOutline");
    const _p$22 = "const text = \"unfinished\nfunction following() {}";
    const _p$23 = "JavaScript";
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$14, [_p$22, _p$23]), "entries");
    const _p$24 = (v_x) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_x, "name");
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "map", [_p$24]);
    const _p$25 = "text";
    const _p$26 = "following";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "deepEqual", [_tmp$16, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$25, _p$26])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_p$15, _p$16]);
  const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$17 = "production source runtime outline reaches downstream navigation and installation";
  const _p$18 = () => {
    const v_entries = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "readFileSync");
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6global("URL");
    const _p$19 = "../desk-web/source_editor_runtime_js/navigation.mbt";
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$11, [_p$19, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "meta"), "url")]);
    const _p$20 = "utf8";
    const v_text = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_tmp$12, _p$20]);
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "codeOutline");
    const _p$21 = "MoonBit";
    v_entries.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [v_text, _p$21]), "entries");
    const _p$22 = "sync_code_outline";
    const _p$23 = "select_code_outline";
    const _p$24 = "reveal_source_location";
    const _p$25 = "install_source_editor_runtime";
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$22, _p$23, _p$24, _p$25]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$14 = 0;
    while (true) {
      const _ = _tmp$14;
      if (_ < _bind$2) {
        const item_3320 = _bind$3[_];
        const v_entry = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        const _tmp$15 = v_entries.val;
        const _p$26 = (v_entry$2) => {
          const _p$27 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_entry$2, "name"), item_3320);
          return _p$27;
        };
        v_entry.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "find", [_p$26]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "ok", [v_entry.val, item_3320]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_entry.val, "start"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_entry.val, "end")]), item_3320]);
        _tmp$14 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$17, _p$18]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moondesk_2dweb32source__code__outline__test__mjs10initialize({meta: import.meta, "test": deskImport0["default"], "assert": deskImport1["default"], "readFileSync": deskImport2["readFileSync"], "codeOutline": deskImport3["codeOutline"]});
