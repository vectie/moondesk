// Generated from ui/desk-web/source_json_order_js/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "./source-json-values.js"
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
function _M0DTPC16result6ResultGRPC16bigint6BigIntRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16bigint6BigIntRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC16bigint6BigIntRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16bigint6BigIntRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE2Ok.prototype.$tag = 1;
function $i32_ctz(a) {
  a >>>= 0;
  if (a === 0) return 32;
  a &= -a;
  return 31 - Math.clz32(a);
}
var _M0MPC16bigint6BigInt9from__int = (x) => BigInt(x);
function _M0DTPC16result6ResultGRPC16bigint6BigIntRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16bigint6BigIntRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC16bigint6BigIntRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16bigint6BigIntRPC15error5ErrorE2Ok.prototype.$tag = 1;
var _M0MPC16bigint6BigInt17js__parse__string = (str, start, end, base, some, none) => {
  try {
    if (base === 10) {
      const input = start === 0 && end === str.length ? str : str.slice(start, end);
      return some(BigInt(input));
    }
    const negative = str.charCodeAt(start) === 45;
    const digits = str.slice(negative ? start + 1 : start, end);
    const prefix = base === 2 ? "0b" : base === 8 ? "0o" : "0x";
    const value = BigInt(prefix + digits);
    return some(negative ? -value : value);
  } catch (_) {
    return none;
  }
};
function _M0DTPC16option6OptionGRPC16bigint6BigIntE4None() {}
_M0DTPC16option6OptionGRPC16bigint6BigIntE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGRPC16bigint6BigIntE4None__ = new _M0DTPC16option6OptionGRPC16bigint6BigIntE4None();
function _M0DTPC16option6OptionGRPC16bigint6BigIntE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGRPC16bigint6BigIntE4Some.prototype.$tag = 1;
var _M0MPC16bigint6BigInt21js__to__string__radix = (x, radix) => x.toString(radix);
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
var _M0MPC16bigint6BigInt11compare__js = (x, y) => x < y ? -1 : x > y ? 1 : 0;
var _M0MPC16bigint6BigInt12op__neg__ffi = (x) => -x;
var _M0MPC16bigint6BigInt12op__add__ffi = (x, y) => x + y;
var _M0MPC16bigint6BigInt12op__sub__ffi = (x, y) => x - y;
var _M0MPC16bigint6BigInt12op__mul__ffi = (x, y) => x * y;
var _M0MPC16bigint6BigInt7js__shl = (x, y) => x << BigInt(y);
var _M0MPC16bigint6BigInt7js__lor = (x, y) => x | y;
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
var _M0FPC16bigint16syntax__err__str = "invalid syntax";
var _M0FPC16bigint14base__err__str = "invalid base";
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP36vectie14moondesk_2dweb6bridge7missing = _M0FP36vectie14moondesk_2dweb6bridge6global("undefined");
const _p = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
var _M0FP36vectie14moondesk_2dweb6bridge11null__value = _p;
function _M0IP016_24default__implPB7Compare2ltGRPC16bigint6BigIntE(x, y) {
  return _M0IPC16bigint6BigIntPB7Compare7compare(x, y) < 0;
}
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
function _M0FPC16bigint11syntax__errGRPC16bigint6BigIntE() {
  return new _M0DTPC16result6ResultGRPC16bigint6BigIntRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC16bigint16syntax__err__str));
}
function _M0FPC16bigint11syntax__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC16bigint16syntax__err__str));
}
function _M0FPC16bigint9base__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC16bigint14base__err__str));
}
function _M0FPC16bigint17digit__from__char(x) {
  return x >= 48 && x <= 57 ? x - 48 | 0 : x >= 65 && x <= 90 ? x + -55 | 0 : x >= 97 && x <= 122 ? x + -87 | 0 : undefined;
}
function _M0FPC16bigint11pow2__shift(radix) {
  return radix >= 2 && (radix & (radix - 1 | 0)) === 0 ? $i32_ctz(radix) : undefined;
}
function _M0MPC16bigint6BigInt19from__string__radix(str, radix) {
  const len = str.end - str.start | 0;
  const sign = str.str.charCodeAt(str.start) === 45 ? -1 : 1;
  const start = sign === -1 ? 1 : 0;
  if (start === len) {
    const _bind = _M0FPC16bigint11syntax__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  let acc = 0n;
  const _bind = _M0FPC16bigint11pow2__shift(radix);
  if (_bind === undefined) {
    const base = _M0MPC16bigint6BigInt9from__int(radix);
    let _tmp = start;
    while (true) {
      const i = _tmp;
      if (i < len) {
        _L: {
          _L$2: {
            const _bind$2 = _M0FPC16bigint17digit__from__char(str.str.charCodeAt(str.start + i | 0));
            if (_bind$2 === undefined) {
              break _L$2;
            } else {
              const _Some = _bind$2;
              const _digit = _Some;
              if (_digit < radix) {
                acc = _M0IPC16bigint6BigIntPB3Add3add(_M0IPC16bigint6BigIntPB3Mul3mul(acc, base), _M0MPC16bigint6BigInt9from__int(_digit));
              } else {
                break _L$2;
              }
            }
            break _L;
          }
          const _bind$2 = _M0FPC16bigint11syntax__errGuE();
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            _ok._0;
          } else {
            return _bind$2;
          }
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  } else {
    const _Some = _bind;
    const _shift = _Some;
    let _tmp = start;
    while (true) {
      const i = _tmp;
      if (i < len) {
        _L: {
          _L$2: {
            const _bind$2 = _M0FPC16bigint17digit__from__char(str.str.charCodeAt(str.start + i | 0));
            if (_bind$2 === undefined) {
              break _L$2;
            } else {
              const _Some$2 = _bind$2;
              const _digit = _Some$2;
              if (_digit < radix) {
                acc = _M0IPC16bigint6BigIntPB5BitOr3lor(_M0IPC16bigint6BigIntPB3Shl3shl(acc, _shift), _M0MPC16bigint6BigInt9from__int(_digit));
              } else {
                break _L$2;
              }
            }
            break _L;
          }
          const _bind$2 = _M0FPC16bigint11syntax__errGuE();
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            _ok._0;
          } else {
            return _bind$2;
          }
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  return new _M0DTPC16result6ResultGRPC16bigint6BigIntRPC15error5ErrorE2Ok(sign === -1 ? _M0IPC16bigint6BigIntPB3Neg3neg(acc) : acc);
}
function _M0FPC16bigint21parse__bigint_2einner(str, base) {
  if (base < 2 || base > 36) {
    const _bind = _M0FPC16bigint9base__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  if ((str.end - str.start | 0) === 0) {
    const _bind = _M0FPC16bigint11syntax__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  const _bind = str.str.charCodeAt(str.start + ((str.end - str.start | 0) - 1 | 0) | 0);
  if (_bind >= 48 && _bind <= 57) {
  } else {
    if (_bind >= 65 && _bind <= 90) {
    } else {
      if (_bind >= 97 && _bind <= 122) {
      } else {
        const _bind$2 = _M0FPC16bigint11syntax__errGuE();
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _ok._0;
        } else {
          return _bind$2;
        }
      }
    }
  }
  if (base === 10) {
    _L: {
      _L$2: {
        _L$3: {
          _L$4: {
            if ((str.end - str.start | 0) >= 2) {
              const _x = str.str.charCodeAt(str.start);
              if (_x === 48) {
                const _x$2 = str.str.charCodeAt(str.start + 1 | 0);
                switch (_x$2) {
                  case 120: {
                    break _L$4;
                  }
                  case 88: {
                    break _L$4;
                  }
                  case 111: {
                    break _L$4;
                  }
                  case 79: {
                    break _L$4;
                  }
                  case 98: {
                    break _L$4;
                  }
                  case 66: {
                    break _L$4;
                  }
                }
              } else {
                if ((str.end - str.start | 0) >= 3) {
                  if (_x === 45) {
                    const _x$2 = str.str.charCodeAt(str.start + 1 | 0);
                    if (_x$2 === 48) {
                      const _x$3 = str.str.charCodeAt(str.start + 2 | 0);
                      switch (_x$3) {
                        case 120: {
                          break _L$4;
                        }
                        case 88: {
                          break _L$4;
                        }
                        case 111: {
                          break _L$4;
                        }
                        case 79: {
                          break _L$4;
                        }
                        case 98: {
                          break _L$4;
                        }
                        case 66: {
                          break _L$4;
                        }
                      }
                    } else {
                      if (_x$2 >= 48 && _x$2 <= 57) {
                      } else {
                        break _L$2;
                      }
                    }
                  } else {
                    if (_x >= 48 && _x <= 57) {
                    } else {
                      break _L$2;
                    }
                  }
                } else {
                  if (_x >= 48 && _x <= 57) {
                  } else {
                    if (_x === 45) {
                      const _x$2 = str.str.charCodeAt(str.start + 1 | 0);
                      if (_x$2 >= 48 && _x$2 <= 57) {
                      } else {
                        break _L$2;
                      }
                    } else {
                      break _L$2;
                    }
                  }
                }
              }
            } else {
              if ((str.end - str.start | 0) >= 1) {
                const _x = str.str.charCodeAt(str.start);
                if (_x >= 48 && _x <= 57) {
                } else {
                  break _L$2;
                }
              } else {
                break _L$2;
              }
            }
            break _L$3;
          }
          const _bind$2 = _M0FPC16bigint11syntax__errGuE();
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            _ok._0;
          } else {
            return _bind$2;
          }
        }
        break _L;
      }
      const _bind$2 = _M0FPC16bigint11syntax__errGuE();
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _ok._0;
      } else {
        return _bind$2;
      }
    }
  }
  _L: {
    switch (base) {
      case 2: {
        break _L;
      }
      case 8: {
        break _L;
      }
      case 10: {
        break _L;
      }
      case 16: {
        break _L;
      }
      default: {
        return _M0MPC16bigint6BigInt19from__string__radix(str, base);
      }
    }
  }
  const _bind$2 = _M0MPC16bigint6BigInt17js__parse__string(str.str, str.start, str.start + (str.end - str.start | 0) | 0, base, (value) => new _M0DTPC16option6OptionGRPC16bigint6BigIntE4Some(value), _M0DTPC16option6OptionGRPC16bigint6BigIntE4None__);
  if (_bind$2.$tag === 1) {
    const _Some = _bind$2;
    const _value = _Some._0;
    return new _M0DTPC16result6ResultGRPC16bigint6BigIntRPC15error5ErrorE2Ok(_value);
  } else {
    return _M0FPC16bigint11syntax__errGRPC16bigint6BigIntE();
  }
}
function _M0MPC16bigint6BigInt18to__string_2einner(self, radix) {
  if (radix < 2 || radix > 36) {
    $panic("radix must be between 2 and 36");
  }
  return _M0MPC16bigint6BigInt21js__to__string__radix(self, radix);
}
function _M0IPC16bigint6BigIntPB7Compare7compare(self, other) {
  return _M0MPC16bigint6BigInt11compare__js(self, other);
}
function _M0IPC16bigint6BigIntPB3Neg3neg(self) {
  return _M0MPC16bigint6BigInt12op__neg__ffi(self);
}
function _M0IPC16bigint6BigIntPB3Add3add(self, other) {
  return _M0MPC16bigint6BigInt12op__add__ffi(self, other);
}
function _M0IPC16bigint6BigIntPB3Sub3sub(self, other) {
  return _M0MPC16bigint6BigInt12op__sub__ffi(self, other);
}
function _M0IPC16bigint6BigIntPB3Mul3mul(self, other) {
  return _M0MPC16bigint6BigInt12op__mul__ffi(self, other);
}
function _M0IPC16bigint6BigIntPB3Shl3shl(self, n) {
  if (n < 0) {
    $panic("negative shift count");
  }
  return _M0MPC16bigint6BigInt7js__shl(self, n);
}
function _M0IPC16bigint6BigIntPB5BitOr3lor(self, other) {
  return _M0MPC16bigint6BigInt7js__lor(self, other);
}
function _M0FPC16string21parse__bigint_2einner(str, radix) {
  return _M0FPC16bigint21parse__bigint_2einner(str, radix);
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
function _M0FP36vectie14moondesk_2dweb6bridge12throw__error(error) {
  const signal = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("AbortSignal"), "abort", [error]);
  return _M0FP36vectie14moondesk_2dweb6bridge4call(signal, "throwIfAborted", []);
}
function _M0FP36vectie14moondesk_2dweb6bridge5exact(a, b, operation) {
  let left;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge4text(a);
      const _bind$2 = _M0FPC16string21parse__bigint_2einner(new _M0TPC16string10StringView(_bind, 0, _bind.length), 10);
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        left = _ok._0;
      } else {
        const _err = _bind$2;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    left = $panic();
  }
  let right;
  let _try_err$2;
  _L$2: {
    _L$3: {
      const _bind = _M0FP36vectie14moondesk_2dweb6bridge4text(b);
      const _bind$2 = _M0FPC16string21parse__bigint_2einner(new _M0TPC16string10StringView(_bind, 0, _bind.length), 10);
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        right = _ok._0;
      } else {
        const _err = _bind$2;
        _try_err$2 = _err._0;
        break _L$3;
      }
      break _L$2;
    }
    right = $panic();
  }
  if (operation === "<") {
    const _p$2 = _M0IP016_24default__implPB7Compare2ltGRPC16bigint6BigIntE(left, right);
    return _p$2;
  }
  const n = operation === "+" ? _M0IPC16bigint6BigIntPB3Add3add(left, right) : _M0IPC16bigint6BigIntPB3Sub3sub(left, right);
  const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("BigInt");
  const _p$2 = _M0MPC16bigint6BigInt18to__string_2einner(n, 10);
  return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_p$2]);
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
function _M0FP36vectie14moondesk_2dweb23source__json__order__js10initialize(bindings) {
  const v_decimal = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_compare_decimal = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_field_at = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_prepare_json_order = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_apply_json_order = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = (v_raw) => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$3 = "^(-?)(\\d+)(?:\\.(\\d+))?(?:[eE]([+-]?\\d+))?$";
    const _p$4 = "";
    const v_match = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$3, _p$4]), "exec", [v_raw]);
    const v_exponent = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_match, _M0FP36vectie14moondesk_2dweb6bridge4text(4)), () => {
      const _p$5 = "0";
      return _p$5;
    });
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$5 = "^[+-]";
    const _p$6 = "";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$5, _p$6]);
    const _p$7 = "";
    const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_exponent, "replace", [_tmp$3, _p$7]), "length"), 256, ">");
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$9 = "Ordering supports number exponents up to 256 digits.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$9]));
    }
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_match, _M0FP36vectie14moondesk_2dweb6bridge4text(2)), _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_match, _M0FP36vectie14moondesk_2dweb6bridge4text(3)), () => {
      const _p$9 = "";
      return _p$9;
    }));
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$9 = "^0+";
    const _p$10 = "";
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$9, _p$10]);
    const _p$11 = "";
    const v_digits = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "replace", [_tmp$6, _p$11]);
    const _p$12 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_digits);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$12)) {
      const _tmp$7 = { _0: "sign", _1: 0 };
      const _p$13 = "";
      const _tmp$8 = { _0: "digits", _1: _p$13 };
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("BigInt");
      const _p$14 = "0";
      return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$8, { _0: "magnitude", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$14]) }], 3));
    }
    let _tmp$7;
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_match, _M0FP36vectie14moondesk_2dweb6bridge4text(1)))) {
      const _p$13 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
      _tmp$7 = _p$13;
    } else {
      _tmp$7 = 1;
    }
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "sign", _1: _tmp$7 }, { _0: "digits", _1: v_digits }, { _0: "magnitude", _1: _M0FP36vectie14moondesk_2dweb6bridge5exact(_M0FP36vectie14moondesk_2dweb6bridge5exact(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("BigInt"), [v_exponent]), _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("BigInt"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_match, _M0FP36vectie14moondesk_2dweb6bridge4text(3)), () => {
      const _p$13 = "";
      return _p$13;
    }), "length")]), "-"), _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("BigInt"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_digits, "length")]), "+") }], 3));
  };
  v_decimal.val = _p$2;
  const _p$3 = (v_a, v_b) => {
    const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_a, "sign"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_b, "sign"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$4)) {
      let _tmp;
      const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_a, "sign"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_b, "sign"), "<");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
        const _p$6 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
        _tmp = _p$6;
      } else {
        _tmp = 1;
      }
      return _tmp;
    }
    const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_a, "sign"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
      return 0;
    }
    const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_a, "magnitude"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_b, "magnitude"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$6)) {
      let _tmp;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge5exact(_M0FP36vectie14moondesk_2dweb6bridge3get(v_a, "magnitude"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_b, "magnitude"), "<"))) {
        const _p$7 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
        _tmp = _p$7;
      } else {
        _tmp = 1;
      }
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge6number(_tmp) * _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_a, "sign"));
      return _p$7;
    }
    let v_i = 0;
    while (true) {
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_i, _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "max", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_a, "digits"), "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_b, "digits"), "length")]), "<");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
        const v_x = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_a, "digits"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_i)), () => {
          const _p$8 = "0";
          return _p$8;
        });
        const v_y = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_b, "digits"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_i)), () => {
          const _p$8 = "0";
          return _p$8;
        });
        const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_x, v_y);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
          let _tmp;
          const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_x, v_y, "<");
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$9)) {
            const _p$10 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
            _tmp = _p$10;
          } else {
            _tmp = 1;
          }
          const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge6number(_tmp) * _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_a, "sign"));
          return _p$10;
        }
        v_i = _M0FP36vectie14moondesk_2dweb6bridge3add(v_i, 1);
        v_i;
        continue;
      } else {
        break;
      }
    }
    return 0;
  };
  v_compare_decimal.val = _p$3;
  const _p$4 = (v_record, v_tokens) => {
    let v_node = v_record;
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_tokens);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_1209 = _bind$3[_];
        const _p$5 = "object";
        const _p$6 = "array";
        const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$5, _p$6]), "includes", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "type")]));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
          const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$8 = "The field pointer continues through a scalar; null is not a missing field.";
          return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$8]));
        }
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "type");
        const _p$8 = "array";
        const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$8);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$9, () => {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$10 = "^(?:0|[1-9]\\d*)$";
          const _p$11 = "";
          const _p$12 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$10, _p$11]), "test", [item_1209]));
          return _p$12;
        }))) {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$10 = "Field array positions require canonical zero-based integers.";
          return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$10]));
        }
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "children");
        const _p$10 = (v_child) => {
          const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_child, "key"), item_1209);
          return _p$11;
        };
        const v_matches = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "filter", [_p$10]);
        const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_matches, "length"), 1, ">");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$11)) {
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$12 = "The field pointer is ambiguous because of duplicate keys.";
          return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$12]));
        }
        const _p$12 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_matches, "length"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$12)) {
          return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
        }
        v_node = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_matches, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "node");
        v_node;
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return v_node;
  };
  v_field_at.val = _p$4;
  const _p$5 = (v_text, v_pointer, v_field, v_type, v_direction, v_missing) => {
    const _p$6 = "number";
    const _p$7 = "string";
    const _p$8 = "boolean";
    const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$6, _p$7, _p$8]), "includes", [v_type]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$9)) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$10 = "Choose field type: number, string or boolean.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$10]));
    }
    const _p$10 = "asc";
    const _p$11 = "desc";
    const _p$12 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$10, _p$11]), "includes", [v_direction]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$12)) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$13 = "Choose order: asc or desc.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$13]));
    }
    const _p$13 = "error";
    const _p$14 = "first";
    const _p$15 = "last";
    const _p$16 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$13, _p$14, _p$15]), "includes", [v_missing]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$16)) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$17 = "Choose missing-field policy: error, first or last. Null is not missing.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$17]));
    }
    const v_tokens = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "jsonPointerTokens"), [v_field]);
    const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_tokens, "length"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$17)) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$18 = "Choose a nonempty relative field pointer, such as /priority.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$18]));
    }
    const v_root = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseJsonDocument"), [v_text]);
    const v_target = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resolveJsonPointer"), [v_root, v_pointer]);
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "type");
    const _p$18 = "array";
    const _p$19 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp, _p$18);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$19)) {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$20 = "Choose a JSON record array.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$20]));
    }
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "children");
    const _p$20 = (arg_0, v_index) => {
      const v_node = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "node");
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "type");
      const _p$21 = "object";
      const _p$22 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$21);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$22)) {
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$23 = `Item ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_index)} is not a record object.`;
        return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$23]));
      }
      const v_value = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field_at.val, [v_node, v_tokens]);
      const _p$23 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_value);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$23, () => {
        const _p$24 = "error";
        const _p$25 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_missing, _p$24);
        return _p$25;
      }))) {
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$24 = `Item ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_index)} is missing the selected field.`;
        return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$24]));
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_value, () => {
        const _p$24 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_value, "type"), v_type);
        return _p$24;
      }))) {
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$24 = `Item ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_index)} has ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_value, "type"))}; every present field must be ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_type)}. Null is not missing.`;
        return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$24]));
      }
      const v_raw = _M0FP36vectie14moondesk_2dweb6bridge9and__then(v_value, () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_value, "start"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_value, "end")]));
      const _tmp$4 = { _0: "index", _1: v_index };
      const _tmp$5 = { _0: "raw", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "start"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "end")]) };
      const _p$24 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_value);
      const _tmp$6 = { _0: "missing", _1: _p$24 };
      let _tmp$7;
      const _p$25 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_value);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$25)) {
        _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      } else {
        const _p$26 = "number";
        const _p$27 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_type, _p$26);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$27)) {
          _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_decimal.val, [v_raw]);
        } else {
          _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [v_raw]);
        }
      }
      return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, _tmp$6, { _0: "key", _1: _tmp$7 }], 4));
    };
    const v_records = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "map", [_p$20]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_records])]));
    const _p$21 = (v_a, v_b) => {
      const _p$22 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_a, "missing"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_b, "missing"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$22)) {
        let _tmp$4;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_a, "missing"))) {
          const _p$23 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
          _tmp$4 = _p$23;
        } else {
          _tmp$4 = 1;
        }
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6number(_tmp$4);
        let _tmp$6;
        const _p$23 = "first";
        const _p$24 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_missing, _p$23);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$24)) {
          _tmp$6 = 1;
        } else {
          const _p$25 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
          _tmp$6 = _p$25;
        }
        const _p$25 = _tmp$5 * _M0FP36vectie14moondesk_2dweb6bridge6number(_tmp$6);
        return _p$25;
      }
      let v_result;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_a, "missing"))) {
        v_result = 0;
      } else {
        const _p$23 = "number";
        const _p$24 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_type, _p$23);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$24)) {
          v_result = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_compare_decimal.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_a, "key"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_b, "key")]);
        } else {
          const _p$25 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_a, "key"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_b, "key"), "<");
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$25)) {
            const _p$26 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
            v_result = _p$26;
          } else {
            const _p$26 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_a, "key"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_b, "key"), ">");
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$26)) {
              v_result = 1;
            } else {
              v_result = 0;
            }
          }
        }
      }
      let _tmp$4;
      const _p$23 = "asc";
      const _p$24 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_direction, _p$23);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$24)) {
        _tmp$4 = v_result;
      } else {
        const _p$25 = -_M0FP36vectie14moondesk_2dweb6bridge6number(v_result);
        _tmp$4 = _p$25;
      }
      return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_tmp$4, () => {
        const _p$25 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_a, "index")) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_b, "index"));
        return _p$25;
      });
    };
    const v_ordered = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "sort", [_p$21]);
    let v_cursor = _M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "start");
    const _p$22 = "";
    let v_after = _p$22;
    let v_i = 0;
    while (true) {
      const _p$23 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_i, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "children"), "length"), "<");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$23)) {
        const v_node = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        v_node.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "children"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_i)), "node");
        v_after = _M0FP36vectie14moondesk_2dweb6bridge3add(v_after, _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "slice", [v_cursor, _M0FP36vectie14moondesk_2dweb6bridge3get(v_node.val, "start")]), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_ordered, _M0FP36vectie14moondesk_2dweb6bridge4text(v_i)), "raw")));
        v_after;
        v_cursor = _M0FP36vectie14moondesk_2dweb6bridge3get(v_node.val, "end");
        v_cursor;
        v_i = _M0FP36vectie14moondesk_2dweb6bridge3add(v_i, 1);
        v_i;
        continue;
      } else {
        break;
      }
    }
    v_after = _M0FP36vectie14moondesk_2dweb6bridge3add(v_after, _M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "slice", [v_cursor, _M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "end")]));
    v_after;
    const v_output = _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "slice", [0, _M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "start")]), v_after), _M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "end")]));
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseJsonDocument"), [v_output]);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _tmp$5 = { _0: "text", _1: v_text };
    const _tmp$6 = { _0: "pointer", _1: v_pointer };
    const _tmp$7 = { _0: "field", _1: v_field };
    const _tmp$8 = { _0: "type", _1: v_type };
    const _tmp$9 = { _0: "direction", _1: v_direction };
    const _tmp$10 = { _0: "missing", _1: v_missing };
    const _tmp$11 = { _0: "output", _1: v_output };
    const _tmp$12 = { _0: "before", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "start"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "end")]) };
    const _tmp$13 = { _0: "after", _1: v_after };
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _p$23 = (v_item) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "index");
    const _tmp$15 = { _0: "originalIndexes", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "freeze", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_ordered, "map", [_p$23])]) };
    const _p$24 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_output, v_text);
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "freeze", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, _tmp$15, { _0: "changed", _1: _p$24 }], 11))]);
  };
  v_prepare_json_order.val = _p$5;
  const _p$6 = (v_plan, v_text, v_pointer, v_field, v_type, v_direction, v_missing) => {
    const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_plan);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$7, () => {
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "text"), v_text);
      return _p$8;
    }), () => {
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "pointer"), v_pointer);
      return _p$8;
    }), () => {
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "field"), v_field);
      return _p$8;
    }), () => {
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "type"), v_type);
      return _p$8;
    }), () => {
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "direction"), v_direction);
      return _p$8;
    }), () => {
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "missing"), v_missing);
      return _p$8;
    }))) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$8 = "Draft, array or ordering settings changed. Preview the ordering again.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$8]));
    }
    const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "changed"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$9 = "The array is already in this order. No draft edit is needed.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$9]));
    }
    return _M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "output");
  };
  v_apply_json_order.val = _p$6;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "prepareJsonOrder", _1: v_prepare_json_order.val }, { _0: "applyJsonOrder", _1: v_apply_json_order.val }], 2));
}

const deskModule = _M0FP36vectie14moondesk_2dweb23source__json__order__js10initialize({"parseJsonDocument": deskImport0["parseJsonDocument"], "resolveJsonPointer": deskImport0["resolveJsonPointer"], "jsonPointerTokens": deskImport0["jsonPointerTokens"]});
export const prepareJsonOrder = deskModule["prepareJsonOrder"];
export const applyJsonOrder = deskModule["applyJsonOrder"];
