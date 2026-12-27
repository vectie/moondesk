// Generated from ui/desk-web/source_code_outline_js/module.mbt by scripts/build-web.mbtx
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB4IterGRPC16string10StringViewE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB4IterGcE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function $oob() {
  throw new Error("Index out of bounds");
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
var _M0FPB13js__index__of = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var _M0FPB13js__substring = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var _M0FPB22js__code__unit__string = (c) => String.fromCharCode(c);
function _M0TPB8MutLocalGORPC16string10StringViewE(param0) {
  this.val = param0;
}
function _M0TPB4IterGUiRPC16string10StringViewEE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPC13ref3RefGbE(param0) {
  this.val = param0;
}
function _M0TPC13ref3RefGRP36vectie14moondesk_2dweb25source__code__outline__js4MaskE(param0) {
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
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0DTP36vectie14moondesk_2dweb25source__code__outline__js4Mask4Code() {}
_M0DTP36vectie14moondesk_2dweb25source__code__outline__js4Mask4Code.prototype.$tag = 0;
var _M0DTP36vectie14moondesk_2dweb25source__code__outline__js4Mask4Code__ = new _M0DTP36vectie14moondesk_2dweb25source__code__outline__js4Mask4Code();
function _M0DTP36vectie14moondesk_2dweb25source__code__outline__js4Mask7Comment() {}
_M0DTP36vectie14moondesk_2dweb25source__code__outline__js4Mask7Comment.prototype.$tag = 1;
var _M0DTP36vectie14moondesk_2dweb25source__code__outline__js4Mask7Comment__ = new _M0DTP36vectie14moondesk_2dweb25source__code__outline__js4Mask7Comment();
function _M0DTP36vectie14moondesk_2dweb25source__code__outline__js4Mask5Quote(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb25source__code__outline__js4Mask5Quote.prototype.$tag = 2;
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var _M0MPB4Iter4nextN6constrS29GRPC16string10StringViewE = 0;
var _M0MPB4Iter4nextN6constrS30GRPC16string10StringViewE = 0;
var _M0MPB4Iter4nextN6constrS37GcE = 0;
var _M0MPB4Iter4nextN6constrS38GcE = 0;
var _M0MPB4Iter4IterN6constrS53GRPC16string10StringViewE = 0;
var _M0MPB4Iter4IterN6constrS59GcE = 0;
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0MPC16string10StringView4findN6constrS179 = 0;
var _M0FP36vectie14moondesk_2dweb6bridge7missing = _M0FP36vectie14moondesk_2dweb6bridge6global("undefined");
var _M0FP36vectie14moondesk_2dweb25source__code__outline__js13code__outlineN6recordS356 = new _M0TPC16string10StringView("\n", 0, 1);
function _M0MPC16string10StringView12unsafe__view(self, start, end) {
  return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC16string10StringView21clamped__view_2einner(self, start, end) {
  const len = self.end - self.start | 0;
  const str = self.str;
  const base = self.start;
  let lo;
  if (start <= 0) {
    lo = 0;
  } else {
    if (start >= len) {
      lo = len;
    } else {
      let _tmp;
      const _p = str.charCodeAt(base + start | 0);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = str.charCodeAt((base + start | 0) - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        lo = start + 1 | 0;
      } else {
        lo = start;
      }
    }
  }
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _e = _Some;
    if (_e <= 0) {
      hi = 0;
    } else {
      if (_e >= len) {
        hi = len;
      } else {
        let _tmp;
        const _p = str.charCodeAt(base + _e | 0);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = str.charCodeAt((base + _e | 0) - 1 | 0);
          _tmp = _p$2 >= 55296 && _p$2 <= 56319;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          hi = _e - 1 | 0;
        } else {
          hi = _e;
        }
      }
    }
  }
  return lo >= hi ? new _M0TPC16string10StringView(str, base + lo | 0, base + lo | 0) : new _M0TPC16string10StringView(str, base + lo | 0, base + hi | 0);
}
function _M0MPB4Iter4nextGRPC16string10StringViewE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS30GRPC16string10StringViewE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS29GRPC16string10StringViewE;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGcE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === -1) {
    self.size_hint = _M0MPB4Iter4nextN6constrS38GcE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS37GcE;
    }
  }
  return result;
}
function _M0MPB4Iter4IterGRPC16string10StringViewE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS53GRPC16string10StringViewE;
  }
  return new _M0TPB4IterGRPC16string10StringViewE(f, size_hint$2);
}
function _M0MPB4Iter4IterGcE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS59GcE;
  }
  return new _M0TPB4IterGcE(f, size_hint$2);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string10StringView4iter(self) {
  const start = self.start;
  const end = self.end;
  const index = new _M0TPB8MutLocalGiE(start);
  return _M0MPB4Iter4IterGcE(() => {
    if (index.val < end) {
      const c1 = self.str.charCodeAt(index.val);
      if (c1 >= 55296 && c1 <= 56319 && (index.val + 1 | 0) < self.end) {
        const c2 = self.str.charCodeAt(index.val + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          index.val = index.val + 2 | 0;
          return _M0FPB32code__point__of__surrogate__pair(c1, c2);
        }
      }
      index.val = index.val + 1 | 0;
      return c1;
    } else {
      return -1;
    }
  }, undefined);
}
function _M0FPB19kmp__failure__table(pattern) {
  const m = pattern.end - pattern.start | 0;
  const table = $make_array_len_and_init(m, 0);
  let k = 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < m) {
      const c = pattern.str.charCodeAt(pattern.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (i >>> 0 < table.length) {
        table[i] = k;
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return table;
}
function _M0FPB24find__pattern__kmp__from(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = _M0FPB19kmp__failure__table(pattern);
  let k = 0;
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const c = target.str.charCodeAt(target.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (k === m) {
        return (i - m | 0) + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < candidate_end) {
      if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB42find__two__anchor__candidate__from__string(data, start, candidate_end, first, last_offset, last) {
  return _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last);
}
function _M0FPB21string__ranges__equal(left, left_start, right, right_start, length) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < length) {
      if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FPB22find__by__two__anchors(target, pattern) {
  const target_len = target.end - target.start | 0;
  const pattern_len = pattern.end - pattern.start | 0;
  const target_start = target.start;
  const pattern_start = pattern.start;
  const last_offset = pattern_len - 1 | 0;
  const candidate_end = ((target_start + target_len | 0) - pattern_len | 0) + 1 | 0;
  const first = pattern.str.charCodeAt(pattern.start);
  const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
  const middle_len = last_offset - 1 | 0;
  let _tmp = target_start;
  let _tmp$2 = 0;
  while (true) {
    const pos = _tmp;
    const failures = _tmp$2;
    if (pos < candidate_end) {
      const found = _M0FPB42find__two__anchor__candidate__from__string(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if (_M0FPB21string__ranges__equal(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return _M0FPB24find__pattern__kmp__from(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0FPB13find__pattern(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = _M0FPB13js__index__of(target.str, target_start, target_start + (target.end - target.start | 0) | 0, _M0FPB13js__substring(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return _M0FPB22find__by__two__anchors(target, pattern);
  }
}
function _M0FPB24find__code__unit__scalar(data, start, end, code) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < end) {
      if (data.charCodeAt(pos) === code) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB30find__code__unit__from__string(data, start, end, code) {
  return (end - start | 0) <= 8 ? _M0FPB24find__code__unit__scalar(data, start, end, code) : _M0FPB13js__index__of(data, start, end, _M0FPB22js__code__unit__string(code));
}
function _M0FPB28find__code__unit__from__view(target, start, end, code) {
  const target_start = target.start;
  const found = _M0FPB30find__code__unit__from__string(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function _M0MPC16string10StringView16find__code__unit(self, code) {
  const found = _M0FPB28find__code__unit__from__view(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function _M0MPC16string10StringView4find(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return _M0MPC16string10StringView4findN6constrS179;
    }
    case 1: {
      return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
    }
  }
}
function _M0MPC16string6String6repeat(self, n) {
  if (n < 0) {
    return $panic("negative repeat count");
  } else {
    if (n === 0) {
      return "";
    } else {
      if (n === 1) {
        return self;
      } else {
        const len = self.length;
        const total = Math.imul(len, n) | 0;
        if (len === 0 || (total / n | 0) === len) {
          const buf = _M0MPB13StringBuilder21StringBuilder_2einner(total);
          const str = self;
          let _tmp = 0;
          while (true) {
            const _ = _tmp;
            if (_ < n) {
              buf.val = `${buf.val}${str}`;
              _tmp = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return buf.val;
        } else {
          return $panic("repeat result too large");
        }
      }
    }
  }
}
function _M0MPB4Iter3mapGcRPC16string10StringViewE(self, f) {
  return new _M0TPB4IterGRPC16string10StringViewE(() => {
    const _bind = _M0MPB4Iter4nextGcE(self);
    if (_bind === -1) {
      return undefined;
    } else {
      const _Some = _bind;
      const _x = _Some;
      return f(_x);
    }
  }, self.size_hint);
}
function _M0IPC14char4CharPB4Show10to__string(self) {
  return String.fromCodePoint(self);
}
function _M0MPC16string10StringView5split(self, sep) {
  const sep_len = sep.end - sep.start | 0;
  if (sep_len === 0) {
    return _M0MPB4Iter3mapGcRPC16string10StringViewE(_M0MPC16string10StringView4iter(self), (c) => {
      const _bind = _M0IPC14char4CharPB4Show10to__string(c);
      return new _M0TPC16string10StringView(_bind, 0, _bind.length);
    });
  }
  const remaining = new _M0TPB8MutLocalGORPC16string10StringViewE(self);
  return _M0MPB4Iter4IterGRPC16string10StringViewE(() => {
    const _bind = remaining.val;
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _view = _Some;
      const _bind$2 = _M0MPC16string10StringView4find(_view, sep);
      if (_bind$2 === undefined) {
        remaining.val = undefined;
        return _view;
      } else {
        const _Some$2 = _bind$2;
        const _end = _Some$2;
        remaining.val = _M0MPC16string10StringView12unsafe__view(_view, _end + sep_len | 0, _view.end - _view.start | 0);
        return _M0MPC16string10StringView12unsafe__view(_view, 0, _end);
      }
    }
  }, undefined);
}
function _M0MPC16string6String5split(self, sep) {
  return _M0MPC16string10StringView5split(new _M0TPC16string10StringView(self, 0, self.length), sep);
}
function _M0MPB4Iter5iter2GRPC16string10StringViewE(self) {
  const i = new _M0TPB8MutLocalGiE(0);
  return new _M0TPB4IterGUiRPC16string10StringViewEE(() => {
    const _bind = _M0MPB4Iter4nextGRPC16string10StringViewE(self);
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _elem = _Some;
      const result = { _0: i.val, _1: _elem };
      i.val = i.val + 1 | 0;
      return result;
    }
  }, self.size_hint);
}
function _M0MPB5Iter24nextGiRPC16string10StringViewE(self) {
  return _M0MPB4Iter4nextGRPC16string10StringViewE(self);
}
function _M0MPC13ref3Ref3RefGbE(x) {
  return new _M0TPC13ref3RefGbE(x);
}
function _M0MPC13ref3Ref3RefGRP36vectie14moondesk_2dweb25source__code__outline__js4MaskE(x) {
  return new _M0TPC13ref3RefGRP36vectie14moondesk_2dweb25source__code__outline__js4MaskE(x);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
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
function _M0FP36vectie14moondesk_2dweb25source__code__outline__js4word(c) {
  return c >= 97 && c <= 122 ? true : c >= 65 && c <= 90 ? true : c >= 48 && c <= 57 ? true : c === 95 ? true : c === 36;
}
function _M0FP36vectie14moondesk_2dweb25source__code__outline__js10regex__end(line, start) {
  let in_class = false;
  let i = start + 1 | 0;
  while (true) {
    if (i < (line.end - line.start | 0)) {
      const _bind = i;
      if (_bind < 0 || _bind >= (line.end - line.start | 0)) {
        $panic();
      }
      const _bind$2 = line.str.charCodeAt(line.start + _bind | 0);
      switch (_bind$2) {
        case 92: {
          i = i + 1 | 0;
          break;
        }
        case 91: {
          in_class = true;
          break;
        }
        case 93: {
          in_class = false;
          break;
        }
        case 47: {
          if (!in_class) {
            return i + 1 | 0;
          }
          break;
        }
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return line.end - line.start | 0;
}
function _M0FP36vectie14moondesk_2dweb25source__code__outline__js13visible__code(line, state, python, js, expression) {
  let i = 0;
  let start = 0;
  const len = line.end - line.start | 0;
  let visible = "";
  _L: while (true) {
    if (i < len) {
      const _bind = i;
      if (_bind < 0 || _bind >= (line.end - line.start | 0)) {
        $panic();
      }
      const c = line.str.charCodeAt(line.start + _bind | 0);
      let next;
      if ((i + 1 | 0) < len) {
        const _bind$2 = i + 1 | 0;
        if (_bind$2 < 0 || _bind$2 >= (line.end - line.start | 0)) {
          $panic();
        }
        next = line.str.charCodeAt(line.start + _bind$2 | 0);
      } else {
        next = 0;
      }
      const _bind$2 = state.val;
      switch (_bind$2.$tag) {
        case 1: {
          if (c === 42 && next === 47) {
            i = i + 2 | 0;
            start = i;
            state.val = _M0DTP36vectie14moondesk_2dweb25source__code__outline__js4Mask4Code__;
          } else {
            i = i + 1 | 0;
          }
          break;
        }
        case 2: {
          const _Quote = _bind$2;
          const _delimiter = _Quote._0;
          const _triple = _Quote._1;
          if (c === 92) {
            i = i + 2 | 0;
          } else {
            let _tmp;
            if (c === _delimiter) {
              let _tmp$2;
              if (!_triple) {
                _tmp$2 = true;
              } else {
                let _tmp$3;
                if (next === c) {
                  let _tmp$4;
                  if ((i + 2 | 0) < len) {
                    const _bind$3 = i + 2 | 0;
                    if (_bind$3 < 0 || _bind$3 >= (line.end - line.start | 0)) {
                      $panic();
                    }
                    _tmp$4 = line.str.charCodeAt(line.start + _bind$3 | 0) === c;
                  } else {
                    _tmp$4 = false;
                  }
                  _tmp$3 = _tmp$4;
                } else {
                  _tmp$3 = false;
                }
                _tmp$2 = _tmp$3;
              }
              _tmp = _tmp$2;
            } else {
              _tmp = false;
            }
            if (_tmp) {
              i = i + (_triple ? 3 : 1) | 0;
              start = i;
              state.val = _M0DTP36vectie14moondesk_2dweb25source__code__outline__js4Mask4Code__;
            } else {
              i = i + 1 | 0;
            }
          }
          break;
        }
        default: {
          if (python && c === 35 || !python && (c === 47 && next === 47)) {
            break _L;
          }
          const block = !python && (c === 47 && next === 42);
          let literal;
          switch (c) {
            case 34: {
              literal = true;
              break;
            }
            case 39: {
              literal = true;
              break;
            }
            case 96: {
              literal = true;
              break;
            }
            default: {
              literal = false;
            }
          }
          const regexp = js && (c === 47 && expression.val);
          if (block || (literal || regexp)) {
            visible = `${visible}${_M0MPC16string6String6repeat(" ", start - visible.length | 0)}${_M0MPC16string10StringView9to__owned(_M0MPC16string10StringView21clamped__view_2einner(line, start, i))}`;
            if (block) {
              state.val = _M0DTP36vectie14moondesk_2dweb25source__code__outline__js4Mask7Comment__;
              i = i + 2 | 0;
            } else {
              if (literal) {
                let triple;
                if (python) {
                  let _tmp;
                  if (next === c) {
                    let _tmp$2;
                    if ((i + 2 | 0) < len) {
                      const _bind$3 = i + 2 | 0;
                      if (_bind$3 < 0 || _bind$3 >= (line.end - line.start | 0)) {
                        $panic();
                      }
                      _tmp$2 = line.str.charCodeAt(line.start + _bind$3 | 0) === c;
                    } else {
                      _tmp$2 = false;
                    }
                    _tmp = _tmp$2;
                  } else {
                    _tmp = false;
                  }
                  triple = _tmp;
                } else {
                  triple = false;
                }
                state.val = new _M0DTP36vectie14moondesk_2dweb25source__code__outline__js4Mask5Quote(c, triple);
                expression.val = false;
                i = i + (triple ? 3 : 1) | 0;
              } else {
                i = _M0FP36vectie14moondesk_2dweb25source__code__outline__js10regex__end(line, i);
                start = i;
                expression.val = false;
              }
            }
          } else {
            _L$2: {
              _L$3: {
                if (!js) {
                  break _L$3;
                } else {
                  _L$4: {
                    _L$5: {
                      switch (c) {
                        case 32: {
                          break _L$5;
                        }
                        case 9: {
                          break _L$5;
                        }
                        case 13: {
                          break _L$5;
                        }
                        default: {
                          if (_M0FP36vectie14moondesk_2dweb25source__code__outline__js4word(c)) {
                            const from = i;
                            i = i + 1 | 0;
                            while (true) {
                              let _tmp;
                              if (i < len) {
                                const _bind$3 = i;
                                if (_bind$3 < 0 || _bind$3 >= (line.end - line.start | 0)) {
                                  $panic();
                                }
                                _tmp = _M0FP36vectie14moondesk_2dweb25source__code__outline__js4word(line.str.charCodeAt(line.start + _bind$3 | 0));
                              } else {
                                _tmp = false;
                              }
                              if (_tmp) {
                                i = i + 1 | 0;
                                continue;
                              } else {
                                break;
                              }
                            }
                            const _bind$3 = _M0MPC16string10StringView21clamped__view_2einner(line, from, i);
                            let _tmp;
                            if ((_bind$3.end - _bind$3.start | 0) === 6) {
                              const _x = _bind$3.str.charCodeAt(_bind$3.start);
                              switch (_x) {
                                case 114: {
                                  const _x$2 = _bind$3.str.charCodeAt(_bind$3.start + 1 | 0);
                                  if (_x$2 === 101) {
                                    const _x$3 = _bind$3.str.charCodeAt(_bind$3.start + 2 | 0);
                                    if (_x$3 === 116) {
                                      const _x$4 = _bind$3.str.charCodeAt(_bind$3.start + 3 | 0);
                                      if (_x$4 === 117) {
                                        const _x$5 = _bind$3.str.charCodeAt(_bind$3.start + 4 | 0);
                                        if (_x$5 === 114) {
                                          const _x$6 = _bind$3.str.charCodeAt(_bind$3.start + 5 | 0);
                                          if (_x$6 === 110) {
                                            _tmp = true;
                                          } else {
                                            _tmp = false;
                                          }
                                        } else {
                                          _tmp = false;
                                        }
                                      } else {
                                        _tmp = false;
                                      }
                                    } else {
                                      _tmp = false;
                                    }
                                  } else {
                                    _tmp = false;
                                  }
                                  break;
                                }
                                case 100: {
                                  const _x$3 = _bind$3.str.charCodeAt(_bind$3.start + 1 | 0);
                                  if (_x$3 === 101) {
                                    const _x$4 = _bind$3.str.charCodeAt(_bind$3.start + 2 | 0);
                                    if (_x$4 === 108) {
                                      const _x$5 = _bind$3.str.charCodeAt(_bind$3.start + 3 | 0);
                                      if (_x$5 === 101) {
                                        const _x$6 = _bind$3.str.charCodeAt(_bind$3.start + 4 | 0);
                                        if (_x$6 === 116) {
                                          const _x$7 = _bind$3.str.charCodeAt(_bind$3.start + 5 | 0);
                                          if (_x$7 === 101) {
                                            _tmp = true;
                                          } else {
                                            _tmp = false;
                                          }
                                        } else {
                                          _tmp = false;
                                        }
                                      } else {
                                        _tmp = false;
                                      }
                                    } else {
                                      _tmp = false;
                                    }
                                  } else {
                                    _tmp = false;
                                  }
                                  break;
                                }
                                case 116: {
                                  const _x$4 = _bind$3.str.charCodeAt(_bind$3.start + 1 | 0);
                                  if (_x$4 === 121) {
                                    const _x$5 = _bind$3.str.charCodeAt(_bind$3.start + 2 | 0);
                                    if (_x$5 === 112) {
                                      const _x$6 = _bind$3.str.charCodeAt(_bind$3.start + 3 | 0);
                                      if (_x$6 === 101) {
                                        const _x$7 = _bind$3.str.charCodeAt(_bind$3.start + 4 | 0);
                                        if (_x$7 === 111) {
                                          const _x$8 = _bind$3.str.charCodeAt(_bind$3.start + 5 | 0);
                                          if (_x$8 === 102) {
                                            _tmp = true;
                                          } else {
                                            _tmp = false;
                                          }
                                        } else {
                                          _tmp = false;
                                        }
                                      } else {
                                        _tmp = false;
                                      }
                                    } else {
                                      _tmp = false;
                                    }
                                  } else {
                                    _tmp = false;
                                  }
                                  break;
                                }
                                default: {
                                  _tmp = false;
                                }
                              }
                            } else {
                              if ((_bind$3.end - _bind$3.start | 0) === 5) {
                                const _x = _bind$3.str.charCodeAt(_bind$3.start);
                                switch (_x) {
                                  case 116: {
                                    const _x$2 = _bind$3.str.charCodeAt(_bind$3.start + 1 | 0);
                                    if (_x$2 === 104) {
                                      const _x$3 = _bind$3.str.charCodeAt(_bind$3.start + 2 | 0);
                                      if (_x$3 === 114) {
                                        const _x$4 = _bind$3.str.charCodeAt(_bind$3.start + 3 | 0);
                                        if (_x$4 === 111) {
                                          const _x$5 = _bind$3.str.charCodeAt(_bind$3.start + 4 | 0);
                                          if (_x$5 === 119) {
                                            _tmp = true;
                                          } else {
                                            _tmp = false;
                                          }
                                        } else {
                                          _tmp = false;
                                        }
                                      } else {
                                        _tmp = false;
                                      }
                                    } else {
                                      _tmp = false;
                                    }
                                    break;
                                  }
                                  case 121: {
                                    const _x$3 = _bind$3.str.charCodeAt(_bind$3.start + 1 | 0);
                                    if (_x$3 === 105) {
                                      const _x$4 = _bind$3.str.charCodeAt(_bind$3.start + 2 | 0);
                                      if (_x$4 === 101) {
                                        const _x$5 = _bind$3.str.charCodeAt(_bind$3.start + 3 | 0);
                                        if (_x$5 === 108) {
                                          const _x$6 = _bind$3.str.charCodeAt(_bind$3.start + 4 | 0);
                                          if (_x$6 === 100) {
                                            _tmp = true;
                                          } else {
                                            _tmp = false;
                                          }
                                        } else {
                                          _tmp = false;
                                        }
                                      } else {
                                        _tmp = false;
                                      }
                                    } else {
                                      _tmp = false;
                                    }
                                    break;
                                  }
                                  case 97: {
                                    const _x$4 = _bind$3.str.charCodeAt(_bind$3.start + 1 | 0);
                                    if (_x$4 === 119) {
                                      const _x$5 = _bind$3.str.charCodeAt(_bind$3.start + 2 | 0);
                                      if (_x$5 === 97) {
                                        const _x$6 = _bind$3.str.charCodeAt(_bind$3.start + 3 | 0);
                                        if (_x$6 === 105) {
                                          const _x$7 = _bind$3.str.charCodeAt(_bind$3.start + 4 | 0);
                                          if (_x$7 === 116) {
                                            _tmp = true;
                                          } else {
                                            _tmp = false;
                                          }
                                        } else {
                                          _tmp = false;
                                        }
                                      } else {
                                        _tmp = false;
                                      }
                                    } else {
                                      _tmp = false;
                                    }
                                    break;
                                  }
                                  default: {
                                    _tmp = false;
                                  }
                                }
                              } else {
                                if ((_bind$3.end - _bind$3.start | 0) === 4) {
                                  const _x = _bind$3.str.charCodeAt(_bind$3.start);
                                  switch (_x) {
                                    case 99: {
                                      const _x$2 = _bind$3.str.charCodeAt(_bind$3.start + 1 | 0);
                                      if (_x$2 === 97) {
                                        const _x$3 = _bind$3.str.charCodeAt(_bind$3.start + 2 | 0);
                                        if (_x$3 === 115) {
                                          const _x$4 = _bind$3.str.charCodeAt(_bind$3.start + 3 | 0);
                                          if (_x$4 === 101) {
                                            _tmp = true;
                                          } else {
                                            _tmp = false;
                                          }
                                        } else {
                                          _tmp = false;
                                        }
                                      } else {
                                        _tmp = false;
                                      }
                                      break;
                                    }
                                    case 118: {
                                      const _x$3 = _bind$3.str.charCodeAt(_bind$3.start + 1 | 0);
                                      if (_x$3 === 111) {
                                        const _x$4 = _bind$3.str.charCodeAt(_bind$3.start + 2 | 0);
                                        if (_x$4 === 105) {
                                          const _x$5 = _bind$3.str.charCodeAt(_bind$3.start + 3 | 0);
                                          if (_x$5 === 100) {
                                            _tmp = true;
                                          } else {
                                            _tmp = false;
                                          }
                                        } else {
                                          _tmp = false;
                                        }
                                      } else {
                                        _tmp = false;
                                      }
                                      break;
                                    }
                                    default: {
                                      _tmp = false;
                                    }
                                  }
                                } else {
                                  if ((_bind$3.end - _bind$3.start | 0) === 10) {
                                    const _x = _bind$3.str.charCodeAt(_bind$3.start);
                                    if (_x === 105) {
                                      const _x$2 = _bind$3.str.charCodeAt(_bind$3.start + 1 | 0);
                                      if (_x$2 === 110) {
                                        const _x$3 = _bind$3.str.charCodeAt(_bind$3.start + 2 | 0);
                                        if (_x$3 === 115) {
                                          const _x$4 = _bind$3.str.charCodeAt(_bind$3.start + 3 | 0);
                                          if (_x$4 === 116) {
                                            const _x$5 = _bind$3.str.charCodeAt(_bind$3.start + 4 | 0);
                                            if (_x$5 === 97) {
                                              const _x$6 = _bind$3.str.charCodeAt(_bind$3.start + 5 | 0);
                                              if (_x$6 === 110) {
                                                const _x$7 = _bind$3.str.charCodeAt(_bind$3.start + 6 | 0);
                                                if (_x$7 === 99) {
                                                  const _x$8 = _bind$3.str.charCodeAt(_bind$3.start + 7 | 0);
                                                  if (_x$8 === 101) {
                                                    const _x$9 = _bind$3.str.charCodeAt(_bind$3.start + 8 | 0);
                                                    if (_x$9 === 111) {
                                                      const _x$10 = _bind$3.str.charCodeAt(_bind$3.start + 9 | 0);
                                                      if (_x$10 === 102) {
                                                        _tmp = true;
                                                      } else {
                                                        _tmp = false;
                                                      }
                                                    } else {
                                                      _tmp = false;
                                                    }
                                                  } else {
                                                    _tmp = false;
                                                  }
                                                } else {
                                                  _tmp = false;
                                                }
                                              } else {
                                                _tmp = false;
                                              }
                                            } else {
                                              _tmp = false;
                                            }
                                          } else {
                                            _tmp = false;
                                          }
                                        } else {
                                          _tmp = false;
                                        }
                                      } else {
                                        _tmp = false;
                                      }
                                    } else {
                                      _tmp = false;
                                    }
                                  } else {
                                    if ((_bind$3.end - _bind$3.start | 0) === 2) {
                                      const _x = _bind$3.str.charCodeAt(_bind$3.start);
                                      switch (_x) {
                                        case 105: {
                                          const _x$2 = _bind$3.str.charCodeAt(_bind$3.start + 1 | 0);
                                          if (_x$2 === 110) {
                                            _tmp = true;
                                          } else {
                                            _tmp = false;
                                          }
                                          break;
                                        }
                                        case 111: {
                                          const _x$3 = _bind$3.str.charCodeAt(_bind$3.start + 1 | 0);
                                          if (_x$3 === 102) {
                                            _tmp = true;
                                          } else {
                                            _tmp = false;
                                          }
                                          break;
                                        }
                                        default: {
                                          _tmp = false;
                                        }
                                      }
                                    } else {
                                      _tmp = false;
                                    }
                                  }
                                }
                              }
                            }
                            expression.val = _tmp;
                          } else {
                            if ((c === 43 || c === 45) && c === next) {
                              expression.val = false;
                              i = i + 2 | 0;
                            } else {
                              let _tmp;
                              switch (c) {
                                case 61: {
                                  _tmp = true;
                                  break;
                                }
                                case 40: {
                                  _tmp = true;
                                  break;
                                }
                                case 91: {
                                  _tmp = true;
                                  break;
                                }
                                case 123: {
                                  _tmp = true;
                                  break;
                                }
                                case 44: {
                                  _tmp = true;
                                  break;
                                }
                                case 58: {
                                  _tmp = true;
                                  break;
                                }
                                case 59: {
                                  _tmp = true;
                                  break;
                                }
                                case 33: {
                                  _tmp = true;
                                  break;
                                }
                                case 63: {
                                  _tmp = true;
                                  break;
                                }
                                case 38: {
                                  _tmp = true;
                                  break;
                                }
                                case 124: {
                                  _tmp = true;
                                  break;
                                }
                                case 43: {
                                  _tmp = true;
                                  break;
                                }
                                case 45: {
                                  _tmp = true;
                                  break;
                                }
                                case 42: {
                                  _tmp = true;
                                  break;
                                }
                                case 37: {
                                  _tmp = true;
                                  break;
                                }
                                case 94: {
                                  _tmp = true;
                                  break;
                                }
                                case 126: {
                                  _tmp = true;
                                  break;
                                }
                                case 60: {
                                  _tmp = true;
                                  break;
                                }
                                case 62: {
                                  _tmp = true;
                                  break;
                                }
                                default: {
                                  _tmp = false;
                                }
                              }
                              expression.val = _tmp;
                              i = i + 1 | 0;
                            }
                          }
                        }
                      }
                      break _L$4;
                    }
                    break _L$3;
                  }
                }
                break _L$2;
              }
              i = i + 1 | 0;
            }
          }
        }
      }
      continue;
    } else {
      break;
    }
  }
  const _bind = state.val;
  if (_bind.$tag === 0) {
    if (start < i) {
      return `${visible}${_M0MPC16string6String6repeat(" ", start - visible.length | 0)}${_M0MPC16string10StringView9to__owned(_M0MPC16string10StringView21clamped__view_2einner(line, start, i))}`;
    }
  }
  if (js) {
    if (i === len) {
      const _bind$2 = state.val;
      if (_bind$2.$tag === 2) {
        const _Quote = _bind$2;
        const _delim = _Quote._0;
        if (_delim !== 96) {
          state.val = _M0DTP36vectie14moondesk_2dweb25source__code__outline__js4Mask4Code__;
          expression.val = true;
        }
      }
    }
  }
  return visible;
}
function _M0FP36vectie14moondesk_2dweb25source__code__outline__js13code__outline(text, language) {
  const entries = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
  let pattern;
  switch (language) {
    case "MoonBit": {
      pattern = "^\\s*(?:(?:pub(?:\\([^)]*\\))?|priv|async)\\s+)*(fn|struct|enum|trait|type|suberror|let|const)\\s+([A-Za-z_$][\\w$]*(?:::[A-Za-z_$][\\w$]*)?)";
      break;
    }
    case "Python": {
      pattern = "^\\s*(?:async\\s+)?(def|class)\\s+([A-Za-z_$][\\w$]*)";
      break;
    }
    case "JavaScript": {
      pattern = "^\\s*(?:(?:export|default|declare|abstract|async)\\s+)*(function|class|interface|enum|type|const|let|var)\\s+\\*?\\s*([A-Za-z_$][\\w$]*)";
      break;
    }
    case "TypeScript": {
      pattern = "^\\s*(?:(?:export|default|declare|abstract|async)\\s+)*(function|class|interface|enum|type|const|let|var)\\s+\\*?\\s*([A-Za-z_$][\\w$]*)";
      break;
    }
    default: {
      return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "supported", _1: false }, { _0: "entries", _1: entries }], 2));
    }
  }
  const outline = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "supported", _1: true }, { _0: "entries", _1: entries }], 2));
  if (text.length > 120000) {
    const _p = "Code outline unavailable above 120,000 UTF-16 characters";
    _M0FP36vectie14moondesk_2dweb6bridge3put(outline, "unavailable", _p);
    return outline;
  }
  const declaration = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("RegExp"), [pattern]);
  const python = language === "Python";
  const js = language === "JavaScript" || language === "TypeScript";
  const state = _M0MPC13ref3Ref3RefGRP36vectie14moondesk_2dweb25source__code__outline__js4MaskE(_M0DTP36vectie14moondesk_2dweb25source__code__outline__js4Mask4Code__);
  const expression = _M0MPC13ref3Ref3RefGbE(true);
  let offset = 0;
  const _it = _M0MPB4Iter5iter2GRPC16string10StringViewE(_M0MPC16string6String5split(text, _M0FP36vectie14moondesk_2dweb25source__code__outline__js13code__outlineN6recordS356));
  while (true) {
    const _bind = _M0MPB5Iter24nextGiRPC16string10StringViewE(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _x = _Some;
      const _index = _x._0;
      const _line = _x._1;
      const source = _M0FP36vectie14moondesk_2dweb25source__code__outline__js13visible__code(_line, state, python, js, expression);
      const result = _M0FP36vectie14moondesk_2dweb6bridge4call(declaration, "exec", [source]);
      if (_M0FP36vectie14moondesk_2dweb6bridge7present(result)) {
        const name = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(result, "2"));
        const column = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(result, "0")).length - name.length | 0;
        const start = offset + column | 0;
        const _tmp = { _0: "name", _1: name };
        const _tmp$2 = { _0: "kind", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(result, "1") };
        const _p = _index + 1 | 0;
        const _tmp$3 = { _0: "line", _1: _p };
        const _p$2 = column + 1 | 0;
        const _tmp$4 = { _0: "column", _1: _p$2 };
        const _tmp$5 = { _0: "start", _1: start };
        const _p$3 = start + name.length | 0;
        _M0FP36vectie14moondesk_2dweb6bridge4call(entries, "push", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, { _0: "end", _1: _p$3 }], 6))]);
      }
      offset = offset + ((_line.end - _line.start | 0) + 1 | 0) | 0;
      continue;
    }
  }
  return outline;
}
function _M0FP36vectie14moondesk_2dweb25source__code__outline__js10initialize(_bindings) {
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "codeOutline", _1: _M0FP36vectie14moondesk_2dweb25source__code__outline__js13code__outline }], 1));
}

const deskModule = _M0FP36vectie14moondesk_2dweb25source__code__outline__js10initialize({});
export const codeOutline = deskModule["codeOutline"];
