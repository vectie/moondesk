// Generated from ui/desk-web/bakeoff_gallery_js/module.mbt by scripts/build-web.mbtx
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function $oob() {
  throw new Error("Index out of bounds");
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
var _M0MP319moonbit_2dcommunity7rabbita2js5Value4null = () => null;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP36vectie14moondesk_2dweb6bridge7missing = _M0FP36vectie14moondesk_2dweb6bridge6global("undefined");
const _p = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
var _M0FP36vectie14moondesk_2dweb6bridge11null__value = _p;
function _M0MPC15array10FixedArray5makeiGRP319moonbit_2dcommunity7rabbita2js5ValueE(length, value) {
  if (length <= 0) {
    return [];
  } else {
    const array = $make_array_len_and_init(length, value(0));
    let _tmp = 1;
    while (true) {
      const i = _tmp;
      if (i < length) {
        if (i >>> 0 < array.length) {
          array[i] = value(i);
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return array;
  }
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(self, args) {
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
function _M0FP36vectie14moondesk_2dweb6bridge9construct(target, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(target, args);
}
function _M0FP36vectie14moondesk_2dweb6bridge4text(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(item) ? item : _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [item]);
}
function _M0FP36vectie14moondesk_2dweb6bridge6number(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(item) ? item : _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuedE(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [item]);
}
function _M0FP36vectie14moondesk_2dweb6bridge5equal(a, b) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(a) && _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(b) ? _M0FP36vectie14moondesk_2dweb6bridge6number(a) === _M0FP36vectie14moondesk_2dweb6bridge6number(b) : _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValuebE(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "is", [a, b]);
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
function _M0FP36vectie14moondesk_2dweb20bakeoff__gallery__js7element(id) {
  return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "getElementById", [id]);
}
function _M0FP36vectie14moondesk_2dweb20bakeoff__gallery__js6choice(control) {
  return _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(control, "value"));
}
function _M0FP36vectie14moondesk_2dweb20bakeoff__gallery__js10initializeN3urlS75(scenario, control) {
  return `./run.html?design=${_M0FP36vectie14moondesk_2dweb20bakeoff__gallery__js6choice(control)}&state=${_M0FP36vectie14moondesk_2dweb20bakeoff__gallery__js6choice(scenario)}`;
}
function _M0FP36vectie14moondesk_2dweb20bakeoff__gallery__js10initializeN10set__frameS76(scenario, side, control, force) {
  const frame = _M0FP36vectie14moondesk_2dweb20bakeoff__gallery__js7element(side);
  const selected = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(control, "selectedOptions"), "0");
  const title = _M0FP36vectie14moondesk_2dweb6bridge3get(selected, "textContent");
  _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb20bakeoff__gallery__js7element(`${side}-title`), "textContent", title);
  _M0FP36vectie14moondesk_2dweb6bridge3put(frame, "title", title);
  const _p$2 = _M0FP36vectie14moondesk_2dweb20bakeoff__gallery__js10initializeN3urlS75(scenario, control);
  const src = _p$2;
  let _tmp;
  if (force) {
    _tmp = true;
  } else {
    const _p$3 = "src";
    _tmp = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(frame, "getAttribute", [_p$3]), src);
  }
  if (_tmp) {
    _M0FP36vectie14moondesk_2dweb6bridge3put(frame, "src", src);
    return;
  } else {
    return;
  }
}
function _M0FP36vectie14moondesk_2dweb20bakeoff__gallery__js10initializeN4showS77(_env, force) {
  const viewport = _env._5;
  const location = _env._4;
  const controls = _env._3;
  const scenario = _env._2;
  const design = _env._1;
  const comparison = _env._0;
  const compare = _M0FP36vectie14moondesk_2dweb20bakeoff__gallery__js6choice(viewport) === "compare";
  const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb20bakeoff__gallery__js7element("frames"), "dataset");
  const _p$2 = _M0FP36vectie14moondesk_2dweb20bakeoff__gallery__js6choice(viewport);
  _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp, "view", _p$2);
  let _bind_buf = ["compare-field", "right-pane"];
  let _bind_len = 2;
  const _bind = _bind_len;
  const _bind$2 = _bind_buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind) {
      const id = _bind$2[_];
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb20bakeoff__gallery__js7element(id);
      const _p$3 = !compare;
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "hidden", _p$3);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0FP36vectie14moondesk_2dweb20bakeoff__gallery__js10initializeN10set__frameS76(scenario, "left", design, force);
  if (compare) {
    _M0FP36vectie14moondesk_2dweb20bakeoff__gallery__js10initializeN10set__frameS76(scenario, "right", comparison, force);
  }
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb20bakeoff__gallery__js7element("open");
  const _p$3 = _M0FP36vectie14moondesk_2dweb20bakeoff__gallery__js10initializeN3urlS75(scenario, design);
  _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "href", _p$3);
  const next = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge3get(location, "href")]);
  const _bind$3 = controls.len;
  const _bind$4 = controls.buf;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$3) {
      const control = _bind$4[_];
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(next, "searchParams"), "set", [_M0FP36vectie14moondesk_2dweb6bridge3get(control, "id"), _M0FP36vectie14moondesk_2dweb6bridge3get(control, "value")]);
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("history");
  const _p$4 = "";
  _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "replaceState", [_M0FP36vectie14moondesk_2dweb6bridge11null__value, _p$4, next]);
}
function _M0FP36vectie14moondesk_2dweb20bakeoff__gallery__js10initialize(_bindings) {
  const design = _M0FP36vectie14moondesk_2dweb20bakeoff__gallery__js7element("design");
  const scenario = _M0FP36vectie14moondesk_2dweb20bakeoff__gallery__js7element("scenario");
  const viewport = _M0FP36vectie14moondesk_2dweb20bakeoff__gallery__js7element("viewport");
  const comparison = _M0FP36vectie14moondesk_2dweb20bakeoff__gallery__js7element("compare");
  const controls = new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([design, scenario, viewport, comparison], 4);
  const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge3get(design, "options"));
  const _p$3 = _M0MPC15array5Array20unsafe__make__uninitGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$2.len);
  const _p$4 = _p$2.len;
  const _p$5 = _p$2.buf;
  let _tmp = 0;
  while (true) {
    const _p$6 = _tmp;
    if (_p$6 < _p$4) {
      const _p$7 = _p$5[_p$6];
      const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge4call(_p$7, "cloneNode", [true]);
      _p$3.buf[_p$6] = _p$8;
      _tmp = _p$6 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const options = _p$3;
  _M0FP36vectie14moondesk_2dweb6bridge4call(comparison, "replaceChildren", _M0MPC15array10FixedArray5makeiGRP319moonbit_2dcommunity7rabbita2js5ValueE(options.len, (i) => {
    if (i < 0 || i >= options.len) {
      $panic();
    }
    return options.buf[i];
  }));
  const _p$6 = "baseline";
  _M0FP36vectie14moondesk_2dweb6bridge3put(comparison, "value", _p$6);
  const location = _M0FP36vectie14moondesk_2dweb6bridge6global("location");
  const params = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URLSearchParams"), [_M0FP36vectie14moondesk_2dweb6bridge3get(location, "search")]);
  const _bind = controls.len;
  const _bind$2 = controls.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind) {
      const control = _bind$2[_];
      const value = _M0FP36vectie14moondesk_2dweb6bridge4call(params, "get", [_M0FP36vectie14moondesk_2dweb6bridge3get(control, "id")]);
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge3get(control, "options"));
      let _tmp$3;
      let _p$8;
      _L: {
        _L$2: {
          const _p$9 = _p$7.len;
          const _p$10 = _p$7.buf;
          let _tmp$4 = 0;
          while (true) {
            const _p$11 = _tmp$4;
            if (_p$11 < _p$9) {
              const _p$12 = _p$10[_p$11];
              if (_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_p$12, "value"), value)) {
                _p$8 = true;
                break _L$2;
              }
              _tmp$4 = _p$11 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$3 = false;
          break _L;
        }
        _tmp$3 = _p$8;
      }
      if (_tmp$3) {
        _M0FP36vectie14moondesk_2dweb6bridge3put(control, "value", value);
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _env = { _0: comparison, _1: design, _2: scenario, _3: controls, _4: location, _5: viewport };
  const _bind$3 = controls.len;
  const _bind$4 = controls.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$3) {
      const control = _bind$4[_];
      const _p$7 = "change";
      const _p$8 = () => {
        _M0FP36vectie14moondesk_2dweb20bakeoff__gallery__js10initializeN4showS77(_env, false);
      };
      _M0FP36vectie14moondesk_2dweb6bridge4call(control, "addEventListener", [_p$7, _p$8]);
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb20bakeoff__gallery__js7element("reset");
  const _p$7 = "click";
  const _p$8 = () => {
    _M0FP36vectie14moondesk_2dweb20bakeoff__gallery__js10initializeN4showS77(_env, true);
  };
  _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "addEventListener", [_p$7, _p$8]);
  _M0FP36vectie14moondesk_2dweb20bakeoff__gallery__js10initializeN4showS77(_env, false);
}

_M0FP36vectie14moondesk_2dweb20bakeoff__gallery__js10initialize({});
