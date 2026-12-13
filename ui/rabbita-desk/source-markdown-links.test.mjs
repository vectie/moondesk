// Generated from ui/desk-web/source_markdown_links_test_mjs/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "node:test"
import * as deskImport1 from "node:assert/strict"
import * as deskImport2 from "node:fs"
import * as deskImport3 from "./source-markdown-links.js"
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuedE(self, args) {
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
function _M0FP36vectie14moondesk_2dweb6bridge3add(a, b) {
  if (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(a) || _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(b)) {
    const _p = `${_M0FP36vectie14moondesk_2dweb6bridge4text(a)}${_M0FP36vectie14moondesk_2dweb6bridge4text(b)}`;
    return _p;
  } else {
    const _p = _M0FP36vectie14moondesk_2dweb6bridge6number(a) + _M0FP36vectie14moondesk_2dweb6bridge6number(b);
    return _p;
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
function _M0FP36vectie14moondesk_2dweb34source__markdown__links__test__mjs10initialize(bindings) {
  const _p = (v_name) => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "readFileSync");
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("URL");
    const _p$2 = `../../docs/samples/markdown-links/${_M0FP36vectie14moondesk_2dweb6bridge4text(v_name)}.md`;
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$2, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "meta"), "url")]);
    const _p$3 = "utf8";
    return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_tmp$3, _p$3]);
  };
  const v_sample = _p;
  const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$2 = "sample retargets both real guide links while preserving labels, titles, code and reference syntax";
  const _p$3 = () => {
    const _p$4 = "guide-before";
    const v_before = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sample, [_p$4]);
    const v_links = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "markdownLinks"), [v_before]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$5 = (v_link) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_link, "destination");
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_links, "map", [_p$5]);
    const _p$6 = "docs/old-guide.md";
    const _p$7 = "docs/faq.md";
    const _p$8 = "docs/old-guide.md";
    const _p$9 = "images/diagram(v1).svg";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "deepEqual", [_tmp$3, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$6, _p$7, _p$8, _p$9])]);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareMarkdownLinkReplacement");
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_links, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "destinationStart");
    const _p$10 = "docs/new-guide.md";
    const _p$11 = "matching";
    const v_plan = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [v_before, _tmp$5, _p$10, _p$11]);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "output");
    const _p$12 = "guide-after";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "equal", [_tmp$7, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sample, [_p$12])]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "matches"), "length"), 2]);
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "applyMarkdownLinkReplacement");
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_links, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "destinationStart");
    const _p$13 = "docs/new-guide.md";
    const _p$14 = "matching";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [v_plan, v_before, _tmp$10, _p$13, _p$14]), _M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "output")]);
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_links);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$11 = 0;
    while (true) {
      const _ = _tmp$11;
      if (_ < _bind$2) {
        const item_1034 = _bind$3[_];
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_before, "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_1034, "destinationStart"), _M0FP36vectie14moondesk_2dweb6bridge3get(item_1034, "destinationEnd")]), _M0FP36vectie14moondesk_2dweb6bridge3get(item_1034, "destination")]);
        _tmp$11 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_p$2, _p$3]);
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$4 = "destinations retain balanced and escaped parentheses, angle forms, titles, brackets and Unicode locations";
  const _p$5 = () => {
    const _p$6 = "😀 [v2 [guide]](docs/a(b(c)).md \"A title\")\r\n![図](docs/a\\(old\\).svg) [Space](<docs/user guide.md> 'Open')";
    const v_text = _p$6;
    const v_links = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "markdownLinks"), [v_text]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$7 = (v_link) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_link, "destination");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_links, "map", [_p$7]);
    const _p$8 = "docs/a(b(c)).md";
    const _p$9 = "docs/a\\(old\\).svg";
    const _p$10 = "<docs/user guide.md>";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "deepEqual", [_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$8, _p$9, _p$10])]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_links, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "label");
    const _p$11 = "v2 [guide]";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "equal", [_tmp$6, _p$11]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_links, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "line"), 1]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_links, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "column"), 17]);
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_links, _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "kind");
    const _p$12 = "image";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "equal", [_tmp$8, _p$12]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_links, _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "line"), 2]);
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareMarkdownLinkReplacement");
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_links, _M0FP36vectie14moondesk_2dweb6bridge4text(2)), "destinationStart");
    const _p$13 = "<new guide.md>";
    const v_plan = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [v_text, _tmp$10, _p$13]);
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "output");
    const _p$14 = "<docs/user guide.md>";
    const _p$15 = "<new guide.md>";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "equal", [_tmp$12, _M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "replace", [_p$14, _p$15])]);
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "output");
    const _p$16 = "\r\n";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "ok", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "includes", [_p$16])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$4, _p$5]);
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$6 = "one vs exact matching includes images but never equivalent escaped spellings";
  const _p$7 = () => {
    const _p$8 = "[a](docs/a(b).md) ![b](docs/a(b).md) [c](docs/a\\(b\\).md) [d](<docs/a(b).md>)";
    const v_text = _p$8;
    const v_links = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "markdownLinks"), [v_text]);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareMarkdownLinkReplacement");
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_links, _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "destinationStart");
    const _p$9 = "other";
    const _p$10 = "one";
    const v_one = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [v_text, _tmp$5, _p$9, _p$10]);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_one, "output");
    const _p$11 = "[a](docs/a(b).md) ![b](other) [c](docs/a\\(b\\).md) [d](<docs/a(b).md>)";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "equal", [_tmp$7, _p$11]);
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareMarkdownLinkReplacement");
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_links, _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "destinationStart");
    const _p$12 = "other";
    const _p$13 = "matching";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [v_text, _tmp$10, _p$12, _p$13]), "matches"), "length"), 2]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$6, _p$7]);
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$8 = "code blocks, spans, indented code, quotes, front matter and raw HTML are excluded conservatively";
  const _p$9 = () => {
    const _p$10 = "---";
    const _p$11 = "title: \"[front](a)\"";
    const _p$12 = "---";
    const _p$13 = "[visible](yes)";
    const _p$14 = "`[code](no)`";
    const _p$15 = "``span ` [code](no)``";
    const _p$16 = "~~~md";
    const _p$17 = "[fenced](no)";
    const _p$18 = "~~~";
    const _p$19 = "- ```md";
    const _p$20 = "  [container fence](no)";
    const _p$21 = "  ```";
    const _p$22 = "    [indented](no)";
    const _p$23 = "> [quoted](no)";
    const _p$24 = "<div>";
    const _p$25 = "[html](no)";
    const _p$26 = "</div>";
    const _p$27 = "";
    const _p$28 = "[after](yes)";
    const _p$29 = "\\[escaped](no)";
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$10, _p$11, _p$12, _p$13, _p$14, _p$15, _p$16, _p$17, _p$18, _p$19, _p$20, _p$21, _p$22, _p$23, _p$24, _p$25, _p$26, _p$27, _p$28, _p$29]);
    const _p$30 = "\n";
    const v_text = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "join", [_p$30]);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "markdownLinks"), [v_text]);
    const _p$31 = (v_link) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_link, "label");
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "map", [_p$31]);
    const _p$32 = "visible";
    const _p$33 = "after";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "deepEqual", [_tmp$8, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$32, _p$33])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$8, _p$9]);
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$10 = "multiline spans and unterminated exclusions do not expose code-looking links";
  const _p$11 = () => {
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "markdownLinks");
    const _p$12 = "`code\n[x](no)\n`\n[y](yes)";
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$12]);
    const _p$13 = (v_link) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_link, "label");
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "map", [_p$13]);
    const _p$14 = "y";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "deepEqual", [_tmp$9, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$14])]);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "markdownLinks");
    const _p$15 = "[x](yes)\n```\n[y](no)";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_p$15]), "length"), 1]);
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "markdownLinks");
    const _p$16 = "`unterminated\n[x](no)";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [_p$16]), "length"), 0]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_p$10, _p$11]);
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$12 = "reference, multiline, malformed and unsupported inline syntax is omitted";
  const _p$13 = () => {
    const _p$14 = "[ref][id]\n[id]: dest\n\n<https://example.com>\n[a](not balanced( )\n[b](url\n\"title\")\n[c](url \"bad)\n[d](ok)";
    const v_text = _p$14;
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "markdownLinks"), [v_text]);
    const _p$15 = (v_link) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_link, "label");
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "map", [_p$15]);
    const _p$16 = "d";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "deepEqual", [_tmp$9, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$16])]);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "markdownLinks");
    const _p$17 = "[ref][id]\n[id]: dest\n\n[a](not balanced( )\n[b](url\n\"title\")\n[c](url \"bad)\n[d](ok)";
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_p$17]);
    const _p$18 = (v_link) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_link, "label");
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "map", [_p$18]);
    const _p$19 = "d";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "deepEqual", [_tmp$13, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$19])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$12, _p$13]);
  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$14 = "empty and angle destinations can be authored without changing labels or title text";
  const _p$15 = () => {
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareMarkdownLinkReplacement");
    const _p$16 = "[label](old)";
    const _p$17 = "";
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$16, 8, _p$17]), "output");
    const _p$18 = "[label]()";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "equal", [_tmp$10, _p$18]);
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$19 = () => {
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareMarkdownLinkReplacement");
      const _p$20 = "[label](old \"title\")";
      const _p$21 = "";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [_p$20, 8, _p$21]);
    };
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$20 = "inspection structure";
    const _p$21 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "throws", [_p$19, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$12, [_p$20, _p$21])]);
    const _p$22 = "<>";
    const _p$23 = "docs/a(b).md";
    const _p$24 = "docs/a\\(b\\).md";
    const _p$25 = "<new path>";
    const _p$26 = "#part";
    const _p$27 = "?q=a&b=2";
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$22, _p$23, _p$24, _p$25, _p$26, _p$27]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$13 = 0;
    while (true) {
      const _ = _tmp$13;
      if (_ < _bind$2) {
        const item_4117 = _bind$3[_];
        const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareMarkdownLinkReplacement");
        const _p$28 = "[label](old \"title\")";
        const v_plan = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$14, [_p$28, 8, item_4117]);
        const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "output");
        const _p$29 = `[label](${_M0FP36vectie14moondesk_2dweb6bridge4text(item_4117)} \"title\")`;
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "equal", [_tmp$16, _p$29]);
        _tmp$13 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$14, _p$15]);
  const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$16 = "invalid replacement is rejected before any source edit";
  const _p$17 = () => {
    const _p$18 = "two words";
    const _p$19 = "(unclosed";
    const _p$20 = "bad)";
    const _p$21 = "<bad";
    const _p$22 = "<a>b";
    const _p$23 = "target \"title\"";
    const _p$24 = "x\ny";
    const _p$25 = "x\u0000y";
    const _p$26 = "x\\";
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$18, _p$19, _p$20, _p$21, _p$22, _p$23, _p$24, _p$25, _p$26]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$9 = 0;
    while (true) {
      const _ = _tmp$9;
      if (_ < _bind$2) {
        const item_4458 = _bind$3[_];
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$27 = () => {
          const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareMarkdownLinkReplacement");
          const _p$28 = "[x](old)";
          return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_p$28, 4, item_4458]);
        };
        const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$28 = "destination token";
        const _p$29 = "";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "throws", [_p$27, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$11, [_p$28, _p$29])]);
        _tmp$9 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$27 = () => {
      const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareMarkdownLinkReplacement");
      const _p$28 = "[x](old)\n[y](keep)";
      const _p$29 = "`";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_p$28, 4, _p$29]);
    };
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$28 = "inspection structure";
    const _p$29 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "throws", [_p$27, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$11, [_p$28, _p$29])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_p$16, _p$17]);
  const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$18 = "prepared edits are immutable and bound to source, selected occurrence, input and scope";
  const _p$19 = () => {
    const _p$20 = "[x](old)";
    const v_text = _p$20;
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareMarkdownLinkReplacement");
    const _p$21 = "new";
    const _p$22 = "one";
    const v_plan = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [v_text, 4, _p$21, _p$22]);
    const _p$23 = " ";
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3add(v_text, _p$23);
    const _p$24 = "new";
    const _p$25 = "one";
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$11, 4, _p$24, _p$25]);
    const _p$26 = "new";
    const _p$27 = "one";
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge4list([v_text, 5, _p$26, _p$27]);
    const _p$28 = "other";
    const _p$29 = "one";
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge4list([v_text, 4, _p$28, _p$29]);
    const _p$30 = "new";
    const _p$31 = "matching";
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$12, _tmp$13, _tmp$14, _M0FP36vectie14moondesk_2dweb6bridge4list([v_text, 4, _p$30, _p$31])]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$15 = 0;
    while (true) {
      const _ = _tmp$15;
      if (_ < _bind$2) {
        const item_4986 = _bind$3[_];
        const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$32 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "applyMarkdownLinkReplacement"), _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4list([v_plan]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [item_4986])]));
        const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$33 = "changed";
        const _p$34 = "";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "throws", [_p$32, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$17, [_p$33, _p$34])]);
        _tmp$15 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$32 = () => {
      const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "applyMarkdownLinkReplacement");
      const object_5243 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_5243, v_plan]);
      const _p$33 = "new";
      const _p$34 = "one";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$17, [object_5243, v_text, 4, _p$33, _p$34]);
    };
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$33 = "changed";
    const _p$34 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "throws", [_p$32, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$17, [_p$33, _p$34])]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "ok", [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "isFrozen", [v_plan])]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "ok", [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "isFrozen", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "matches")])]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "ok", [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "isFrozen", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "matches"), _M0FP36vectie14moondesk_2dweb6bridge4text(0))])]);
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareMarkdownLinkReplacement");
    const _p$35 = "old";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$18, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$19, [v_text, 4, _p$35]), "changed"), false]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$18, _p$19]);
  const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$20 = "explicit size, result, occurrence and nesting limits fail instead of returning partial edits";
  const _p$21 = () => {
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$22 = () => {
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "markdownLinks");
      const _p$23 = "x";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [_M0FP36vectie14moondesk_2dweb6bridge4call(_p$23, "repeat", [_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "MARKDOWN_LINK_LIMITS"), "characters"), 1)])]);
    };
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$23 = "120,000";
    const _p$24 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "throws", [_p$22, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$12, [_p$23, _p$24])]);
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$25 = () => {
      const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "markdownLinks");
      const _p$26 = "[a](x) ";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$14, [_M0FP36vectie14moondesk_2dweb6bridge4call(_p$26, "repeat", [1001])]);
    };
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$26 = "1,000";
    const _p$27 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "throws", [_p$25, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$14, [_p$26, _p$27])]);
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "markdownLinks");
    const _p$28 = "[a](x) ";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$16, [_M0FP36vectie14moondesk_2dweb6bridge4call(_p$28, "repeat", [1000])]), "length"), 1000]);
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "markdownLinks");
    const _p$29 = "[a](";
    const _p$30 = "(";
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$29, _M0FP36vectie14moondesk_2dweb6bridge4call(_p$30, "repeat", [33]));
    const _p$31 = "x";
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$19, _p$31);
    const _p$32 = ")";
    const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$20, _M0FP36vectie14moondesk_2dweb6bridge4call(_p$32, "repeat", [33]));
    const _p$33 = ")";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$18, [_M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$21, _p$33)]), "length"), 0]);
    const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$34 = () => {
      const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareMarkdownLinkReplacement");
      const _p$35 = "[a](x) [b](x)";
      const _p$36 = "y";
      const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge4call(_p$36, "repeat", [60000]);
      const _p$37 = "matching";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$23, [_p$35, 4, _tmp$24, _p$37]);
    };
    const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$35 = "Result exceeds";
    const _p$36 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$22, "throws", [_p$34, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$23, [_p$35, _p$36])]);
    const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$37 = () => {
      const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareMarkdownLinkReplacement");
      const _p$38 = "[a](x)";
      const _p$39 = "y";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$25, [_p$38, 99, _p$39]);
    };
    const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$38 = "no longer available";
    const _p$39 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$24, "throws", [_p$37, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$25, [_p$38, _p$39])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_p$20, _p$21]);
  const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$22 = "reference definition titles and their continuations stay outside a real-link migration";
  const _p$23 = () => {
    const _p$24 = "[ref]: docs/guide.md \"[example](old.md)\"\n\n[continued]:\n  docs/guide.md\n  \"[title example](old.md)\"\n\n[real](old.md)";
    const v_text = _p$24;
    const v_links = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "markdownLinks"), [v_text]);
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$25 = (v_link) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_link, "label");
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_links, "map", [_p$25]);
    const _p$26 = "real";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "deepEqual", [_tmp$13, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$26])]);
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareMarkdownLinkReplacement");
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_links, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "destinationStart");
    const _p$27 = "new.md";
    const _p$28 = "matching";
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$15, [v_text, _tmp$16, _p$27, _p$28]), "output");
    const _p$29 = "[real](old.md)";
    const _p$30 = "[real](new.md)";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "equal", [_tmp$17, _M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "replace", [_p$29, _p$30])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_p$22, _p$23]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moondesk_2dweb34source__markdown__links__test__mjs10initialize({meta: import.meta, "test": deskImport0["default"], "assert": deskImport1["default"], "readFileSync": deskImport2["readFileSync"], "markdownLinks": deskImport3["markdownLinks"], "prepareMarkdownLinkReplacement": deskImport3["prepareMarkdownLinkReplacement"], "applyMarkdownLinkReplacement": deskImport3["applyMarkdownLinkReplacement"], "MARKDOWN_LINK_LIMITS": deskImport3["MARKDOWN_LINK_LIMITS"]});
