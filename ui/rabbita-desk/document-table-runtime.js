// Generated from ui/desk-web/document_table_runtime_js/module.mbt by scripts/build-web.mbtx
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB12random__seed = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function _M0TPB3MapGssE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB5EntryGssE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None() {}
_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__ = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None();
function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some.prototype.$tag = 1;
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
function _M0TPB5ArrayGURP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGUssEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FPB4seed = _M0FPB12random__seed();
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP36vectie14moondesk_2dweb6bridge7missing = _M0FP36vectie14moondesk_2dweb6bridge6global("undefined");
const _p = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
var _M0FP36vectie14moondesk_2dweb6bridge11null__value = _p;
function _M0FPB13consume4__acc(acc, input) {
  const _p$2 = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p$2 << 17 | (_p$2 >>> 15 | 0), 668265263) | 0;
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGURP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGURP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGURP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGURP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGURP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGURP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p$2 = src.length;
      if (src_offset >= 0 && src_offset <= (_p$2 - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGURP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$2 = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$3 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$4 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$5 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$6 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$6}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPC16string6String21clamped__view_2einner(self, start, end) {
  const len = self.length;
  let lo;
  if (start <= 0) {
    lo = 0;
  } else {
    if (start >= len) {
      lo = len;
    } else {
      let _tmp;
      const _p$2 = self.charCodeAt(start);
      if (_p$2 >= 56320 && _p$2 <= 57343) {
        const _p$3 = self.charCodeAt(start - 1 | 0);
        _tmp = _p$3 >= 55296 && _p$3 <= 56319;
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
        const _p$2 = self.charCodeAt(_e);
        if (_p$2 >= 56320 && _p$2 <= 57343) {
          const _p$3 = self.charCodeAt(_e - 1 | 0);
          _tmp = _p$3 >= 55296 && _p$3 <= 56319;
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
  return lo >= hi ? new _M0TPC16string10StringView(self, lo, lo) : new _M0TPC16string10StringView(self, lo, hi);
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  _M0IPB13StringBuilderPB6Logger11write__view(self, _M0MPC16string6String21clamped__view_2einner(value, start, start + len | 0));
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGURP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGURP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGURP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGURP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGURP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGURP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(self, new_cap);
}
function _M0MPC15array5Array4pushGURP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGURP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array5Array20unsafe__make__uninitGRP319moonbit_2dcommunity7rabbita2js5ValueE(len) {
  return new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(new Array(len), len);
}
function _M0FPB21calc__grow__threshold(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0FPB8new__mapGssE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGssE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB21capacity__for__length(length) {
  if (length <= _M0FPB21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPB21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Map capacity overflow");
  }
}
function _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p$2 = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p$2 === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$3 = _p$2;
      _tmp$2 = _p$3;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p$2 = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p$2 === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$3 = _p$2;
      _tmp$2 = _p$3;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map10set__entryGssE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10push__awayGssE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGssE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGssE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGssE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGssE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map4growGssE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGssE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGssE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGssE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGssE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGssE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGssE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3setGssE(self, key, value) {
  _M0MPB3Map15set__with__hashGssE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3MapGssE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGssE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGssE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3getGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_entry.value);
      }
      if (i > _entry.psl) {
        return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map2atGssE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      $panic();
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i <= _entry.psl) {
        _tmp = i + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      } else {
        $panic();
      }
    }
    continue;
  }
}
function _M0IPC16string6StringPB4Hash4hash(self) {
  let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      acc = (acc >>> 0) + (4 >>> 0) | 0;
      const v = self.charCodeAt(i);
      acc = _M0FPB13consume4__acc(acc, v);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FPB13finalize__acc(acc);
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
function _M0FP36vectie14moondesk_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7present(_M0FP36vectie14moondesk_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moondesk_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moondesk_2dweb6bridge7missing;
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
function _M0FP36vectie14moondesk_2dweb6bridge3add(a, b) {
  if (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(a) || _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(b)) {
    const _p$2 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(a)}${_M0FP36vectie14moondesk_2dweb6bridge4text(b)}`;
    return _p$2;
  } else {
    const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge6number(a) + _M0FP36vectie14moondesk_2dweb6bridge6number(b);
    return _p$2;
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge11alternative(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(item) ? item : f();
}
function _M0FP36vectie14moondesk_2dweb6bridge9and__then(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(item) ? f() : item;
}
function _M0FP36vectie14moondesk_2dweb6bridge9defaulted(item, f) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) ? f() : item;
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
function _M0FP36vectie14moondesk_2dweb6bridge6spread(items) {
  return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list(items), "flat", []);
}
function _M0FP36vectie14moondesk_2dweb28document__table__runtime__js14sheet__message(text) {
  let key;
  switch (text) {
    case "Show values": {
      key = "office.sheet_values";
      break;
    }
    case "Show formulas": {
      key = "office.sheet_formulas";
      break;
    }
    case "Export CSV": {
      key = "office.sheet_csv";
      break;
    }
    default: {
      return text;
    }
  }
  const translated = _M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("window"), "MoonSuiteI18n"), "message", [key]);
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(translated) ? _M0FP36vectie14moondesk_2dweb6bridge4text(translated) : text;
}
function _M0FP36vectie14moondesk_2dweb28document__table__runtime__js11sheet__node(tag, class_name) {
  const node = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "createElement", [tag]);
  const _p$2 = "";
  if (!(class_name === _p$2)) {
    _M0FP36vectie14moondesk_2dweb6bridge3put(node, "className", class_name);
  }
  return node;
}
function _M0FP36vectie14moondesk_2dweb28document__table__runtime__js13sheet__button(text) {
  const node = _M0FP36vectie14moondesk_2dweb28document__table__runtime__js11sheet__node("button", "secondary-button");
  const _p$2 = "button";
  _M0FP36vectie14moondesk_2dweb6bridge3put(node, "type", _p$2);
  _M0FP36vectie14moondesk_2dweb6bridge3put(node, "textContent", text);
  return node;
}
function _M0FP36vectie14moondesk_2dweb28document__table__runtime__js13sheet__append(parent, node) {
  _M0FP36vectie14moondesk_2dweb6bridge4call(parent, "append", [node]);
}
function _M0FP36vectie14moondesk_2dweb28document__table__runtime__js24sheet__select__on__click(host, button, index) {
  const _p$2 = () => {
    const _p$3 = "[data-sheet-selection]";
    const input = _M0FP36vectie14moondesk_2dweb6bridge4call(host, "querySelector", [_p$3]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(input, "value", index);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$4 = "input";
    _M0FP36vectie14moondesk_2dweb6bridge4call(input, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$4, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }], 1))])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge3put(button, "onclick", _p$2);
}
function _M0FP36vectie14moondesk_2dweb28document__table__runtime__js15sheet__download(name, csv) {
  const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Blob");
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge4list([csv]);
  const _p$2 = "text/csv;charset=utf-8";
  const blob = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_tmp$2, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "type", _1: _p$2 }], 1))]);
  const url = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), "createObjectURL", [blob]);
  const link = _M0FP36vectie14moondesk_2dweb28document__table__runtime__js11sheet__node("a", "");
  _M0FP36vectie14moondesk_2dweb6bridge3put(link, "href", url);
  const _p$3 = `${name}.csv`;
  _M0FP36vectie14moondesk_2dweb6bridge3put(link, "download", _p$3);
  _M0FP36vectie14moondesk_2dweb28document__table__runtime__js13sheet__append(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "body"), link);
  _M0FP36vectie14moondesk_2dweb6bridge4call(link, "click", []);
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("setTimeout");
  const _p$4 = () => {
    _M0FP36vectie14moondesk_2dweb6bridge4call(link, "remove", []);
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), "revokeObjectURL", [url]);
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$4, 0]);
}
function _M0FP36vectie14moondesk_2dweb28document__table__runtime__js10initializeN14render__valuesS413(_env, formulas) {
  const toggle = _env._1;
  const buttons = _env._0;
  const _p$2 = _M0FP36vectie14moondesk_2dweb28document__table__runtime__js14sheet__message(formulas ? "Show values" : "Show formulas");
  _M0FP36vectie14moondesk_2dweb6bridge3put(toggle, "textContent", _p$2);
  const _p$3 = "aria-pressed";
  const _p$4 = formulas ? "true" : "false";
  _M0FP36vectie14moondesk_2dweb6bridge4call(toggle, "setAttribute", [_p$3, _p$4]);
  const _bind = buttons.len;
  const _bind$2 = buttons.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const _foreach_element = _bind$2[_];
      const _button = _foreach_element._0;
      const _cell = _foreach_element._1;
      const formula = _M0FP36vectie14moondesk_2dweb6bridge3get(_cell, "formula");
      const value = formulas && _M0FP36vectie14moondesk_2dweb6bridge5truth(formula) ? `=${_M0FP36vectie14moondesk_2dweb6bridge4text(formula)}` : _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_cell, "text"));
      _M0FP36vectie14moondesk_2dweb6bridge3put(_button, "textContent", value);
      const _p$5 = "aria-label";
      const _p$6 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_cell, "reference"))} ${value}`;
      _M0FP36vectie14moondesk_2dweb6bridge4call(_button, "setAttribute", [_p$5, _p$6]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP36vectie14moondesk_2dweb28document__table__runtime__js10initialize(_bindings) {
  const v_hosts = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_cell_coordinates = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_sheet_projection = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_sheet_csv = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_enhance_spreadsheet_preview = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = (v_reference) => {
    const v_match = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(v_reference, () => {
      const _p$3 = "";
      return _p$3;
    })]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$3 = "(?:^|!)(\\$?[A-Z]+)\\$?(\\d+)$";
    const _p$4 = "i";
    v_match.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "match", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$3, _p$4])]);
    const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_match.val);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
      return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    }
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_match.val, _M0FP36vectie14moondesk_2dweb6bridge4text(1));
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$6 = "\\$";
    const _p$7 = "g";
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$6, _p$7]);
    const _p$8 = "";
    const v_letters = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "replace", [_tmp$5, _p$8]), "toUpperCase", []);
    let v_column = 0;
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_letters);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$6 = 0;
    while (true) {
      const _ = _tmp$6;
      if (_ < _bind$2) {
        const item_250 = _bind$3[_];
        const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_column) * _M0FP36vectie14moondesk_2dweb6bridge6number(26);
        const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3add(_p$9, _M0FP36vectie14moondesk_2dweb6bridge4call(item_250, "charCodeAt", [0]))) - _M0FP36vectie14moondesk_2dweb6bridge6number(64);
        v_column = _p$10;
        v_column;
        _tmp$6 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "column", _1: v_column }, { _0: "row", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_match.val, _M0FP36vectie14moondesk_2dweb6bridge4text(2))]) }, { _0: "letters", _1: v_letters }], 3));
  };
  v_cell_coordinates.val = _p$2;
  const _p$3 = (v_items, v_section) => {
    const _p$4 = (v_item, v_index) => {
      const object_471 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_471, v_item]);
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_471, "index", v_index);
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_471, "coordinates", _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_cell_coordinates.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "reference")]));
      return object_471;
    };
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(v_items, "map", [_p$4]);
    const _p$5 = (v_item) => {
      const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "section"), v_section);
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$6, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "coordinates"));
    };
    const v_cells = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "filter", [_p$5]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Set");
    const _p$6 = (v_item) => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "coordinates"), "row");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "from", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_M0FP36vectie14moondesk_2dweb6bridge4call(v_cells, "map", [_p$6])])])]));
    const _p$7 = (v_a, v_b) => {
      const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_a) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_b);
      return _p$8;
    };
    const v_rows = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "sort", [_p$7]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("Set");
    const _p$8 = (v_item) => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "coordinates"), "column");
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "from", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_M0FP36vectie14moondesk_2dweb6bridge4call(v_cells, "map", [_p$8])])])]));
    const _p$9 = (v_a, v_b) => {
      const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_a) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_b);
      return _p$10;
    };
    const v_columns = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "sort", [_p$9]);
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "cells", _1: v_cells }, { _0: "rows", _1: v_rows }, { _0: "columns", _1: v_columns }], 3));
  };
  v_sheet_projection.val = _p$3;
  const _p$4 = (v_projection, arg_1) => {
    const v_formulas = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => false);
    const v_cells = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _p$5 = (v_value) => {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(v_value, () => {
        const _p$6 = "";
        return _p$6;
      })]);
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$6 = "\"";
      const _p$7 = "g";
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$6, _p$7]);
      const _p$8 = "\"\"";
      const _p$9 = `\"${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "replace", [_tmp$3, _p$8]))}\"`;
      return _p$9;
    };
    const v_escape = _p$5;
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Map");
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_projection, "cells");
    const _p$6 = (v_item) => {
      const _p$7 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "coordinates"), "row"))}:${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "coordinates"), "column"))}`;
      return _M0FP36vectie14moondesk_2dweb6bridge4list([_p$7, v_item]);
    };
    v_cells.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "map", [_p$6])]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_projection, "rows");
    const _p$7 = (v_row) => {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_projection, "columns");
      const _p$8 = (v_column) => {
        const _tmp$5 = v_cells.val;
        const _p$9 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_row)}:${_M0FP36vectie14moondesk_2dweb6bridge4text(v_column)}`;
        const v_cell = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "get", [_p$9]);
        return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_escape, [_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_formulas, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_cell, "formula"))) ? _M0FP36vectie14moondesk_2dweb6bridge3get(v_cell, "formula") : _M0FP36vectie14moondesk_2dweb6bridge3get(v_cell, "text")]);
      };
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "map", [_p$8]);
      const _p$9 = ",";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "join", [_p$9]);
    };
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "map", [_p$7]);
    const _p$8 = "\r\n";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "join", [_p$8]);
  };
  v_sheet_csv.val = _p$4;
  const _p$5 = (v_state) => {
    const office = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "office");
    const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(office, "kind"));
    const _p$7 = "xlsx";
    if (!(_p$6 === _p$7)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$8 = "[data-testid=\"office-xlsx-preview\"]";
    const host = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "querySelector", [_p$8]);
    if (!_M0FP36vectie14moondesk_2dweb6bridge5truth(host)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const items = _M0FP36vectie14moondesk_2dweb6bridge3get(office, "saved_items");
    const selected = _M0FP36vectie14moondesk_2dweb6bridge3get(office, "selected");
    const item = _M0FP36vectie14moondesk_2dweb6bridge3get(items, _M0FP36vectie14moondesk_2dweb6bridge4text(selected));
    if (!_M0FP36vectie14moondesk_2dweb6bridge5truth(item)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const section = _M0FP36vectie14moondesk_2dweb6bridge3get(item, "section");
    const previous = _M0FP36vectie14moondesk_2dweb6bridge4call(v_hosts.val, "get", [host]);
    const path = _M0FP36vectie14moondesk_2dweb6bridge3get(office, "path");
    const baseline = _M0FP36vectie14moondesk_2dweb6bridge3get(office, "baseline");
    const same_sheet = _M0FP36vectie14moondesk_2dweb6bridge5truth(previous) && (_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(previous, "path"), path) && _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(previous, "section"), section));
    const _p$9 = `[data-document-anchor=\"${_M0FP36vectie14moondesk_2dweb6bridge4text(selected)}\"]`;
    const signature = _p$9;
    const _p$10 = ".document-sheet-grid";
    const prior_root = _M0FP36vectie14moondesk_2dweb6bridge4call(host, "querySelector", [_p$10]);
    if (same_sheet && (_M0FP36vectie14moondesk_2dweb6bridge5truth(prior_root) && _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(previous, "baseline"), baseline))) {
      if (!_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(previous, "selected"), selected)) {
        const _p$11 = "td [aria-pressed=true]";
        const old = _M0FP36vectie14moondesk_2dweb6bridge4call(prior_root, "querySelector", [_p$11]);
        const _p$12 = "aria-pressed";
        const _p$13 = "false";
        _M0FP36vectie14moondesk_2dweb6bridge10method__if(old, "setAttribute", [_p$12, _p$13]);
        const current = _M0FP36vectie14moondesk_2dweb6bridge4call(prior_root, "querySelector", [signature]);
        const _p$14 = "aria-pressed";
        const _p$15 = "true";
        _M0FP36vectie14moondesk_2dweb6bridge10method__if(current, "setAttribute", [_p$14, _p$15]);
        const _p$16 = "nearest";
        const _tmp$2 = { _0: "block", _1: _p$16 };
        const _p$17 = "nearest";
        _M0FP36vectie14moondesk_2dweb6bridge10method__if(current, "scrollIntoView", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "inline", _1: _p$17 }], 2))]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(previous, "selected", selected);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const root = _M0FP36vectie14moondesk_2dweb28document__table__runtime__js11sheet__node("div", "document-sheet-grid");
    const _p$11 = ".document-sheet-scroll";
    const old_scroll = _M0FP36vectie14moondesk_2dweb6bridge10method__if(prior_root, "querySelector", [_p$11]);
    _M0FP36vectie14moondesk_2dweb6bridge10method__if(prior_root, "remove", []);
    _M0FP36vectie14moondesk_2dweb28document__table__runtime__js13sheet__append(host, root);
    const _tmp$2 = { _0: "path", _1: path };
    const _tmp$3 = { _0: "baseline", _1: baseline };
    const _tmp$4 = { _0: "section", _1: section };
    const _tmp$5 = { _0: "selected", _1: selected };
    const _p$12 = same_sheet && _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(previous, "formulas"));
    const snapshot = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, _tmp$5, { _0: "formulas", _1: _p$12 }], 5));
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_hosts.val, "set", [host, snapshot]);
    const projection = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sheet_projection.val, [items, section]);
    const toolbar = _M0FP36vectie14moondesk_2dweb28document__table__runtime__js11sheet__node("div", "document-format-toolbar");
    _M0FP36vectie14moondesk_2dweb28document__table__runtime__js13sheet__append(root, toolbar);
    let last = "";
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(items);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$6 = 0;
    while (true) {
      const index = _tmp$6;
      if (index < _bind$2) {
        const cell = _bind$3[index];
        _L: {
          const part = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(cell, "section"));
          if (part === last) {
            break _L;
          }
          last = part;
          const tab = _M0FP36vectie14moondesk_2dweb28document__table__runtime__js13sheet__button(_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(cell, "sheet_name")));
          _M0FP36vectie14moondesk_2dweb6bridge3put(tab, "title", _M0FP36vectie14moondesk_2dweb6bridge3get(cell, "sheet_name"));
          const active = part === _M0FP36vectie14moondesk_2dweb6bridge4text(section);
          const _p$13 = "aria-pressed";
          const _p$14 = active ? "true" : "false";
          _M0FP36vectie14moondesk_2dweb6bridge4call(tab, "setAttribute", [_p$13, _p$14]);
          const _p$15 = "translate";
          const _p$16 = "no";
          _M0FP36vectie14moondesk_2dweb6bridge4call(tab, "setAttribute", [_p$15, _p$16]);
          if (!active) {
            _M0FP36vectie14moondesk_2dweb28document__table__runtime__js24sheet__select__on__click(host, tab, index);
          }
          _M0FP36vectie14moondesk_2dweb28document__table__runtime__js13sheet__append(toolbar, tab);
          break _L;
        }
        _tmp$6 = index + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const toggle = _M0FP36vectie14moondesk_2dweb28document__table__runtime__js13sheet__button("");
    const download = _M0FP36vectie14moondesk_2dweb28document__table__runtime__js13sheet__button(_M0FP36vectie14moondesk_2dweb28document__table__runtime__js14sheet__message("Export CSV"));
    const _p$13 = _M0FP36vectie14moondesk_2dweb28document__table__runtime__js14sheet__message("Export CSV");
    _M0FP36vectie14moondesk_2dweb6bridge3put(download, "title", _p$13);
    _M0FP36vectie14moondesk_2dweb28document__table__runtime__js13sheet__append(toolbar, toggle);
    _M0FP36vectie14moondesk_2dweb28document__table__runtime__js13sheet__append(toolbar, download);
    const _p$14 = () => {
      const csv = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sheet_csv.val, [projection, _M0FP36vectie14moondesk_2dweb6bridge3get(snapshot, "formulas")]);
      _M0FP36vectie14moondesk_2dweb28document__table__runtime__js15sheet__download(_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item, "sheet_name")), csv);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(download, "onclick", _p$14);
    const scroll = _M0FP36vectie14moondesk_2dweb28document__table__runtime__js11sheet__node("div", "document-sheet-scroll");
    _M0FP36vectie14moondesk_2dweb28document__table__runtime__js13sheet__append(root, scroll);
    const table = _M0FP36vectie14moondesk_2dweb28document__table__runtime__js11sheet__node("table", "");
    const _p$15 = "aria-label";
    _M0FP36vectie14moondesk_2dweb6bridge4call(table, "setAttribute", [_p$15, _M0FP36vectie14moondesk_2dweb6bridge3get(item, "sheet_name")]);
    _M0FP36vectie14moondesk_2dweb28document__table__runtime__js13sheet__append(scroll, table);
    const buttons = new _M0TPB5ArrayGURP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0);
    const _bind$4 = [];
    const lookup = _M0MPB3Map3MapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0TPB9ArrayViewGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(_bind$4, 0, 0), undefined);
    const _bind$5 = [];
    const headings = _M0MPB3Map3MapGssE(new _M0TPB9ArrayViewGUssEE(_bind$5, 0, 0), undefined);
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge3get(projection, "cells"));
    const _bind$7 = _bind$6.len;
    const _bind$8 = _bind$6.buf;
    let _tmp$7 = 0;
    while (true) {
      const _ = _tmp$7;
      if (_ < _bind$7) {
        const cell = _bind$8[_];
        const coords = _M0FP36vectie14moondesk_2dweb6bridge3get(cell, "coordinates");
        const col = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(coords, "column"));
        _M0MPB3Map3setGssE(headings, col, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(coords, "letters")));
        _M0MPB3Map3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(lookup, `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(coords, "row"))}:${col}`, cell);
        _tmp$7 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const columns = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge3get(projection, "columns"));
    const head = _M0FP36vectie14moondesk_2dweb28document__table__runtime__js11sheet__node("thead", "");
    const heading = _M0FP36vectie14moondesk_2dweb28document__table__runtime__js11sheet__node("tr", "");
    _M0FP36vectie14moondesk_2dweb28document__table__runtime__js13sheet__append(table, head);
    _M0FP36vectie14moondesk_2dweb28document__table__runtime__js13sheet__append(head, heading);
    _M0FP36vectie14moondesk_2dweb28document__table__runtime__js13sheet__append(heading, _M0FP36vectie14moondesk_2dweb28document__table__runtime__js11sheet__node("th", ""));
    const _bind$9 = columns.len;
    const _bind$10 = columns.buf;
    let _tmp$8 = 0;
    while (true) {
      const _ = _tmp$8;
      if (_ < _bind$9) {
        const column = _bind$10[_];
        const th = _M0FP36vectie14moondesk_2dweb28document__table__runtime__js11sheet__node("th", "");
        const _p$16 = "col";
        _M0FP36vectie14moondesk_2dweb6bridge3put(th, "scope", _p$16);
        const _p$17 = _M0MPB3Map2atGssE(headings, _M0FP36vectie14moondesk_2dweb6bridge4text(column));
        _M0FP36vectie14moondesk_2dweb6bridge3put(th, "textContent", _p$17);
        _M0FP36vectie14moondesk_2dweb28document__table__runtime__js13sheet__append(heading, th);
        _tmp$8 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const body = _M0FP36vectie14moondesk_2dweb28document__table__runtime__js11sheet__node("tbody", "");
    _M0FP36vectie14moondesk_2dweb28document__table__runtime__js13sheet__append(table, body);
    const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge3get(projection, "rows"));
    const _bind$12 = _bind$11.len;
    const _bind$13 = _bind$11.buf;
    let _tmp$9 = 0;
    while (true) {
      const _ = _tmp$9;
      if (_ < _bind$12) {
        const row = _bind$13[_];
        const tr = _M0FP36vectie14moondesk_2dweb28document__table__runtime__js11sheet__node("tr", "");
        const th = _M0FP36vectie14moondesk_2dweb28document__table__runtime__js11sheet__node("th", "");
        const _p$16 = "row";
        _M0FP36vectie14moondesk_2dweb6bridge3put(th, "scope", _p$16);
        _M0FP36vectie14moondesk_2dweb6bridge3put(th, "textContent", row);
        _M0FP36vectie14moondesk_2dweb28document__table__runtime__js13sheet__append(tr, th);
        _M0FP36vectie14moondesk_2dweb28document__table__runtime__js13sheet__append(body, tr);
        const _bind$14 = columns.len;
        const _bind$15 = columns.buf;
        let _tmp$10 = 0;
        while (true) {
          const _$2 = _tmp$10;
          if (_$2 < _bind$14) {
            const column = _bind$15[_$2];
            _L: {
              const td = _M0FP36vectie14moondesk_2dweb28document__table__runtime__js11sheet__node("td", "");
              _M0FP36vectie14moondesk_2dweb28document__table__runtime__js13sheet__append(tr, td);
              const _bind$16 = _M0MPB3Map3getGsRP319moonbit_2dcommunity7rabbita2js5ValueE(lookup, `${_M0FP36vectie14moondesk_2dweb6bridge4text(row)}:${_M0FP36vectie14moondesk_2dweb6bridge4text(column)}`);
              if (_bind$16.$tag === 1) {
                const _Some = _bind$16;
                const _cell = _Some._0;
                const index = _M0FP36vectie14moondesk_2dweb6bridge3get(_cell, "index");
                const button = _M0FP36vectie14moondesk_2dweb28document__table__runtime__js13sheet__button("");
                const _p$17 = "";
                _M0FP36vectie14moondesk_2dweb6bridge3put(button, "className", _p$17);
                _M0FP36vectie14moondesk_2dweb6bridge3put(button, "title", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_cell, "formula"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_cell, "reference")));
                const _p$18 = "aria-pressed";
                const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(index, selected);
                const _p$20 = _p$19 ? "true" : "false";
                _M0FP36vectie14moondesk_2dweb6bridge4call(button, "setAttribute", [_p$18, _p$20]);
                const attrs = _M0FP36vectie14moondesk_2dweb6bridge3get(button, "dataset");
                _M0FP36vectie14moondesk_2dweb6bridge3put(attrs, "documentAnchor", index);
                const _p$21 = "cell";
                _M0FP36vectie14moondesk_2dweb6bridge3put(attrs, "anchorKind", _p$21);
                _M0FP36vectie14moondesk_2dweb6bridge3put(attrs, "anchorSection", section);
                _M0FP36vectie14moondesk_2dweb6bridge3put(attrs, "anchorReference", _M0FP36vectie14moondesk_2dweb6bridge3get(_cell, "reference"));
                _M0FP36vectie14moondesk_2dweb28document__table__runtime__js24sheet__select__on__click(host, button, index);
                _M0FP36vectie14moondesk_2dweb28document__table__runtime__js13sheet__append(td, button);
                _M0MPC15array5Array4pushGURP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(buttons, { _0: button, _1: _cell });
              } else {
                break _L;
              }
              break _L;
            }
            _tmp$10 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$9 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _env = { _0: buttons, _1: toggle };
    const _p$16 = () => {
      const visible = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(snapshot, "formulas"));
      _M0FP36vectie14moondesk_2dweb6bridge3put(snapshot, "formulas", visible);
      _M0FP36vectie14moondesk_2dweb28document__table__runtime__js10initializeN14render__valuesS413(_env, visible);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(toggle, "onclick", _p$16);
    _M0FP36vectie14moondesk_2dweb28document__table__runtime__js10initializeN14render__valuesS413(_env, _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(snapshot, "formulas")));
    if (same_sheet && _M0FP36vectie14moondesk_2dweb6bridge5truth(old_scroll)) {
      let _bind_buf = ["scrollTop", "scrollLeft"];
      let _bind_len = 2;
      const _bind$14 = _bind_len;
      const _bind$15 = _bind_buf;
      let _tmp$10 = 0;
      while (true) {
        const _ = _tmp$10;
        if (_ < _bind$14) {
          const key = _bind$15[_];
          _M0FP36vectie14moondesk_2dweb6bridge3put(scroll, key, _M0FP36vectie14moondesk_2dweb6bridge3get(old_scroll, key));
          _tmp$10 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_enhance_spreadsheet_preview.val = _p$5;
  v_hosts.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("WeakMap"), []);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "cellCoordinates", _1: v_cell_coordinates.val }, { _0: "sheetProjection", _1: v_sheet_projection.val }, { _0: "sheetCsv", _1: v_sheet_csv.val }, { _0: "enhanceSpreadsheetPreview", _1: v_enhance_spreadsheet_preview.val }], 4));
}

const deskModule = _M0FP36vectie14moondesk_2dweb28document__table__runtime__js10initialize({});
export const cellCoordinates = deskModule["cellCoordinates"];
export const sheetProjection = deskModule["sheetProjection"];
export const sheetCsv = deskModule["sheetCsv"];
export const enhanceSpreadsheetPreview = deskModule["enhanceSpreadsheetPreview"];
