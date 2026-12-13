// Generated from ui/desk-web/review_workflow_runtime_test_mjs/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "node:test"
import * as deskImport1 from "node:assert/strict"
import * as deskImport2 from "./review-workflow-runtime.js"
import * as deskImport3 from "./review-findings.js"
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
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
function _M0FP36vectie14moondesk_2dweb36review__workflow__runtime__test__mjs10initialize(bindings) {
  const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$2 = "historical review preserves renamed file and exact old/new lines";
  const _p$3 = () => {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "reviewDiffSections");
    const _p$4 = "diff --git a/old.mbt b/new.mbt\n--- a/old.mbt\n+++ b/new.mbt\n@@ -9,3 +12,4 @@\n same\n-old\n+new\n+extra\n end\n";
    const v_files = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$4]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_files, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "title");
    const _p$5 = "new.mbt";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "equal", [_tmp$4, _p$5]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_files, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "hunks"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "rows");
    const _p$6 = (v_r) => _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_r, "kind"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_r, "old"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_r, "next")]);
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "map", [_p$6]);
    const _p$7 = "context";
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$7, 9, 12]);
    const _p$8 = "removed";
    const _p$9 = "";
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$8, 10, _p$9]);
    const _p$10 = "added";
    const _p$11 = "";
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$10, _p$11, 13]);
    const _p$12 = "added";
    const _p$13 = "";
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$12, _p$13, 14]);
    const _p$14 = "context";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "deepEqual", [_tmp$7, _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$8, _tmp$9, _tmp$10, _tmp$11, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$14, 11, 15])])]);
    const v_pairs = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "reviewDiffPairs"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_files, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "hunks"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "rows")]);
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_pairs, _M0FP36vectie14moondesk_2dweb6bridge4text(1)), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "text");
    const _p$15 = "old";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "equal", [_tmp$13, _p$15]);
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_pairs, _M0FP36vectie14moondesk_2dweb6bridge4text(1)), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "text");
    const _p$16 = "new";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "equal", [_tmp$15, _p$16]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_pairs, _M0FP36vectie14moondesk_2dweb6bridge4text(2)), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_pairs, _M0FP36vectie14moondesk_2dweb6bridge4text(2)), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "text");
    const _p$17 = "extra";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "equal", [_tmp$17, _p$17]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_pairs, _M0FP36vectie14moondesk_2dweb6bridge4text(3)), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "old"), 11]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_pairs, _M0FP36vectie14moondesk_2dweb6bridge4text(3)), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "next"), 15]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_p$2, _p$3]);
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$4 = "binary and deletion commits preserve file boundaries without invented hunks";
  const _p$5 = () => {
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "reviewDiffSections");
    const _p$6 = "diff --git a/logo.png b/logo.png\nBinary files differ\ndiff --git a/deleted b/deleted\n--- a/deleted\n+++ /dev/null\n@@ -1 +0,0 @@\n-gone\n";
    const v_files = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$6]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_files, "length"), 2]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_files, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "hunks"), "length"), 0]);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_files, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "metadata");
    const _p$7 = "";
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "join", [_p$7]);
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$8 = "Binary files differ";
    const _p$9 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "match", [_tmp$6, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$7, [_p$8, _p$9])]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_files, _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "hunks"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "rows"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "old"), 1]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$4, _p$5]);
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$6 = "finding follow-up carries original source and discussion context";
  const _p$7 = () => {
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "reviewFindingPrompt");
    const _p$8 = "src/main.mbt";
    const _tmp$5 = { _0: "path", _1: _p$8 };
    const _tmp$6 = { _0: "line", _1: 17 };
    const _p$9 = "Handle empty input";
    const _tmp$7 = { _0: "body", _1: _p$9 };
    const _p$10 = "https://github.com/org/repo/pull/1#discussion_r1";
    const _tmp$8 = { _0: "url", _1: _p$10 };
    const _p$11 = "abc";
    const v_prompt = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, _tmp$7, _tmp$8, { _0: "revision", _1: _p$11 }], 5))]);
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$12 = "src\\/main.mbt:17";
    const _p$13 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "match", [v_prompt, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$10, [_p$12, _p$13])]);
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$14 = "reviewed revision abc";
    const _p$15 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "match", [v_prompt, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$12, [_p$14, _p$15])]);
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$16 = "Handle empty input";
    const _p$17 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "match", [v_prompt, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$14, [_p$16, _p$17])]);
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$18 = "#discussion_r1";
    const _p$19 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "match", [v_prompt, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$16, [_p$18, _p$19])]);
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$20 = "Inspect the current code";
    const _p$21 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "match", [v_prompt, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$18, [_p$20, _p$21])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$6, _p$7]);
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$8 = "JSON structural review ignores formatting and key order but reports value paths";
  const _p$9 = () => {
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "reviewJsonChanges");
    const _p$10 = "{\"a\":1,\"b\":2}";
    const _p$11 = "{ \"b\": 2, \"a\": 1 }";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$10, _p$11]), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "reviewJsonChanges");
    const _p$12 = "{\"a/b\":{\"old\":true}}";
    const _p$13 = "{\"a/b\":{\"new\":null}}";
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_p$12, _p$13]);
    const _p$14 = (v_c) => _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "path"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "kind")]);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "map", [_p$14]);
    const _p$15 = "/a~1b/new";
    const _p$16 = "added";
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$15, _p$16]);
    const _p$17 = "/a~1b/old";
    const _p$18 = "removed";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "deepEqual", [_tmp$10, _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$11, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$17, _p$18])])]);
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "reviewJsonChanges");
    const _p$19 = "";
    const _p$20 = "{\"created\":true}";
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [_p$19, _p$20]), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "kind");
    const _p$21 = "added";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "equal", [_tmp$14, _p$21]);
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$22 = () => {
      const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "reviewJsonChanges");
      const _p$23 = "not json";
      const _p$24 = "{}";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$16, [_p$23, _p$24]);
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "throws", [_p$22]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$8, _p$9]);
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$10 = "token changes preserve identifiers and punctuation around replacement";
  const _p$11 = () => {
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "reviewChangedTokens");
    const _p$12 = "return old_value(x)";
    const _p$13 = "return next_value(x)";
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$12, _p$13]);
    const _p$14 = "return ";
    const _p$15 = "old_value";
    const _p$16 = "(x)";
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$14, _p$15, _p$16]);
    const _p$17 = "return ";
    const _p$18 = "next_value";
    const _p$19 = "(x)";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "deepEqual", [_tmp$8, _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$9, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$17, _p$18, _p$19])])]);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "reviewChangedTokens");
    const _p$20 = "same";
    const _p$21 = "same";
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_p$20, _p$21]);
    const _p$22 = "same";
    const _p$23 = "";
    const _p$24 = "";
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$22, _p$23, _p$24]);
    const _p$25 = "same";
    const _p$26 = "";
    const _p$27 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "deepEqual", [_tmp$12, _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$13, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$25, _p$26, _p$27])])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_p$10, _p$11]);
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$12 = "agent review preserves selected scope and asks for actionable findings without edits";
  const _p$13 = () => {
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "reviewAgentPrompt");
    const _p$14 = "working";
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_p$14]);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$15 = "staged and unstaged";
    const _p$16 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "match", [_tmp$9, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$10, [_p$15, _p$16])]);
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "reviewAgentPrompt");
    const _p$17 = "branch";
    const _p$18 = "origin/main";
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [_p$17, _p$18]);
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$19 = "compared with origin\\/main";
    const _p$20 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "match", [_tmp$13, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$14, [_p$19, _p$20])]);
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "reviewAgentPrompt");
    const _p$21 = "commit";
    const _p$22 = "abc123";
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$16, [_p$21, _p$22]);
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$23 = "commit abc123";
    const _p$24 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "match", [_tmp$17, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$18, [_p$23, _p$24])]);
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "reviewAgentPrompt");
    const _p$25 = "custom";
    const _p$26 = "Only parser changes";
    const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$20, [_p$25, _p$26]);
    const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$27 = "Only parser changes";
    const _p$28 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$19, "match", [_tmp$21, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$22, [_p$27, _p$28])]);
    const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "reviewAgentPrompt");
    const _p$29 = "working";
    const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$24, [_p$29]);
    const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$30 = "Do not modify files";
    const _p$31 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$23, "match", [_tmp$25, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$26, [_p$30, _p$31])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$12, _p$13]);
  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$14 = "findings link only matching accepted contexts and canonical command evidence";
  const _p$15 = () => {
    const _p$16 = "one";
    const _tmp$8 = { _0: "id", _1: _p$16 };
    const _p$17 = "book";
    const _tmp$9 = { _0: "workspaceId", _1: _p$17 };
    const _p$18 = "draft";
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, _tmp$9, { _0: "status", _1: _p$18 }], 3));
    const _p$19 = "two";
    const _tmp$11 = { _0: "id", _1: _p$19 };
    const _p$20 = "other";
    const _tmp$12 = { _0: "workspaceId", _1: _p$20 };
    const _p$21 = "draft";
    const v_findings = _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$10, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$11, _tmp$12, { _0: "status", _1: _p$21 }], 3))]);
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "linkSubmittedFindings");
    const _p$22 = "book";
    const _tmp$14 = { _0: "workspaceId", _1: _p$22 };
    const _p$23 = "chat";
    const _tmp$15 = { _0: "sessionId", _1: _p$23 };
    const _p$24 = "client";
    const _tmp$16 = { _0: "clientTurnId", _1: _p$24 };
    const _p$25 = "[Review finding one]\nfix";
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "text", _1: _p$25 }], 1));
    const _p$26 = "[Review finding two]";
    const v_linked = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [v_findings, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, _tmp$15, _tmp$16, { _0: "contexts", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$17, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "text", _1: _p$26 }], 1))]) }], 4))]);
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_linked, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "sessionId");
    const _p$27 = "chat";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$18, "equal", [_tmp$19, _p$27]);
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_linked, _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "status");
    const _p$28 = "draft";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$20, "equal", [_tmp$21, _p$28]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "reconcileReviewFinding"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_linked, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), _M0FP36vectie14moondesk_2dweb6bridge4list([])]), "commandId"), _M0FP36vectie14moondesk_2dweb6bridge7missing]);
    const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "reconcileReviewFinding");
    const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_linked, _M0FP36vectie14moondesk_2dweb6bridge4text(0));
    const _p$29 = "real-turn";
    const _tmp$24 = { _0: "command_id", _1: _p$29 };
    const _p$30 = "completed";
    const _tmp$25 = { _0: "status", _1: _p$30 };
    const _p$31 = "[Review finding one]\nfix";
    const _tmp$26 = { _0: "user", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "content", _1: _p$31 }], 1)) };
    const _p$32 = "Changed the parser";
    const v_current = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$22, [_tmp$23, _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$24, _tmp$25, _tmp$26, { _0: "assistant", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "content", _1: _p$32 }], 1)) }], 4))])]);
    const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_current, "commandId");
    const _p$33 = "real-turn";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$27, "equal", [_tmp$28, _p$33]);
    const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_current, "taskStatus");
    const _p$34 = "completed";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$29, "equal", [_tmp$30, _p$34]);
    const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_current, "status");
    const _p$35 = "submitted";
    const _p$36 = "completed work does not automatically verify a finding";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$31, "equal", [_tmp$32, _p$35, _p$36]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$14, _p$15]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moondesk_2dweb36review__workflow__runtime__test__mjs10initialize({"test": deskImport0["default"], "assert": deskImport1["default"], "reviewDiffSections": deskImport2["reviewDiffSections"], "reviewDiffPairs": deskImport2["reviewDiffPairs"], "reviewFindingPrompt": deskImport2["reviewFindingPrompt"], "reviewJsonChanges": deskImport2["reviewJsonChanges"], "reviewChangedTokens": deskImport2["reviewChangedTokens"], "reviewAgentPrompt": deskImport2["reviewAgentPrompt"], "linkSubmittedFindings": deskImport3["linkSubmittedFindings"], "reconcileReviewFinding": deskImport3["reconcileReviewFinding"]});
