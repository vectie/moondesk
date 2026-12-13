// Generated from ui/desk-web/work_version_runtime_js/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "./ui-locale.js"
import * as deskImport1 from "./specialist-task-csv.js"
import * as deskImport2 from "./ui-icons.js"
function _M0TPC35async8internal9coroutine9Scheduler(param0, param1, param2, param3) {
  this.coro_id = param0;
  this.curr_coro = param1;
  this.run_later = param2;
  this.all_coros = param3;
}
function _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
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
function _M0TPB6Hasher(param0) {
  this.acc = param0;
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function _M0TPB4IterGRP411moonbitlang5async8internal9coroutine9CoroutineE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPC15deque5DequeGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2) {
  this.buf = param0;
  this.len = param1;
  this.head = param2;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function _M0TPC13set3SetGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPC13set5EntryGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2, param3, param4) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
}
function _M0TPC13set5EntryGRP411moonbitlang5async8internal9coroutine9CoroutineE(param0, param1, param2, param3, param4) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
}
function _M0TPB8MutLocalGORPC13set5EntryGRP411moonbitlang5async8internal9coroutine9CoroutineEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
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
function _M0DTPC15error5Error52vectie_2fmoondesk_2dweb_2fbridge_2eInvalid_2eInvalid(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error52vectie_2fmoondesk_2dweb_2fbridge_2eInvalid_2eInvalid.prototype.$tag = 4;
function _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled() {}
_M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled.prototype.$tag = 3;
var _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled__ = new _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled();
function _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure.prototype.$tag = 2;
function _M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__.prototype.$tag = 1;
function _M0DTPC15error5Error51moonbitlang_2fasync_2fjs__async_2eJsError_2eJsError(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error51moonbitlang_2fasync_2fjs__async_2eJsError_2eJsError.prototype.$tag = 0;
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
var _M0MPC16bigint6BigInt11compare__js = (x, y) => x < y ? -1 : x > y ? 1 : 0;
var _M0MPC16bigint6BigInt12op__neg__ffi = (x) => -x;
var _M0MPC16bigint6BigInt12op__add__ffi = (x, y) => x + y;
var _M0MPC16bigint6BigInt12op__sub__ffi = (x, y) => x - y;
var _M0MPC16bigint6BigInt12op__mul__ffi = (x, y) => x * y;
var _M0MPC16bigint6BigInt7js__shl = (x, y) => x << BigInt(y);
var _M0MPC16bigint6BigInt7js__lor = (x, y) => x | y;
function _M0DTP411moonbitlang5async8internal9coroutine5State4Done() {}
_M0DTP411moonbitlang5async8internal9coroutine5State4Done.prototype.$tag = 0;
var _M0DTP411moonbitlang5async8internal9coroutine5State4Done__ = new _M0DTP411moonbitlang5async8internal9coroutine5State4Done();
function _M0DTP411moonbitlang5async8internal9coroutine5State4Fail(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine5State4Fail.prototype.$tag = 1;
function _M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled() {}
_M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled.prototype.$tag = 2;
var _M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled__ = new _M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled();
function _M0DTP411moonbitlang5async8internal9coroutine5State7Running() {}
_M0DTP411moonbitlang5async8internal9coroutine5State7Running.prototype.$tag = 3;
var _M0DTP411moonbitlang5async8internal9coroutine5State7Running__ = new _M0DTP411moonbitlang5async8internal9coroutine5State7Running();
function _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine5State7Suspend.prototype.$tag = 4;
function _M0DTPC16result6ResultGOuRPB9CancelledE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOuRPB9CancelledE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGOuRPB9CancelledE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOuRPB9CancelledE2Ok.prototype.$tag = 1;
function _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0.prototype.$tag = 0;
function _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0.prototype.$tag = 0;
function _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27011_2atry_2f98(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27011_2atry_2f98.prototype.$tag = 1;
function _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2.prototype.$tag = 2;
function _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101.prototype.$tag = 3;
function _M0TP411moonbitlang5async8internal9coroutine9Coroutine(param0, param1, param2, param3, param4, param5, param6) {
  this.coro_id = param0;
  this.state = param1;
  this.shielded = param2;
  this.cancelled = param3;
  this.ready = param4;
  this.downstream = param5;
  this.loc = param6;
}
function _M0DTPC16result6ResultGOuRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOuRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167.prototype.$tag = 0;
function _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162.prototype.$tag = 1;
function _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2.prototype.$tag = 2;
function _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None() {}
_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__ = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None();
function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some.prototype.$tag = 1;
function _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176.prototype.$tag = 0;
function _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1.prototype.$tag = 1;
var _M0FP411moonbitlang5async8internal11event__loop12set__timeout = (duration, f) => setTimeout(f, duration);
var _M0MP311moonbitlang5async9js__async15AbortController5abort = (controller) => controller.abort();
var _M0MP311moonbitlang5async9js__async7JsValue4then = (p, resolve, reject) => p.then(resolve, reject);
function _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94.prototype.$tag = 0;
function _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1.prototype.$tag = 1;
function _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95.prototype.$tag = 2;
function _M0TP311moonbitlang5async9js__async13PromiseWaiterGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1, param2) {
  this.coro = param0;
  this.ret = param1;
  this.err = param2;
}
var _M0MP311moonbitlang5async9js__async11AbortSignal7aborted = (signal) => signal.aborted;
var _M0MP311moonbitlang5async9js__async11AbortSignal9on__abort = (signal, f) => signal.addEventListener('abort', f, { once: true });
var _M0MP311moonbitlang5async9js__async11AbortSignal23remove__abort__listener = (signal, f) => signal.removeEventListener('abort', f);
var _M0MP311moonbitlang5async9js__async7JsValue12abort__error = () => {
   const err = new Error()
   err.name = 'AbortError'
   return err
 };
var _M0MP311moonbitlang5async9js__async7JsValue12new__promise = (f) => new Promise(f);
function _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE19_2adefer__try_2f148(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE19_2adefer__try_2f148.prototype.$tag = 0;
function _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1.prototype.$tag = 1;
function _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153.prototype.$tag = 2;
function _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3.prototype.$tag = 3;
var _M0MP311moonbitlang5async9js__async7JsValue10to__string = (v) => v.toString();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10to__string = (self) => self.toString();
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value4null = () => null;
var _M0MP319moonbit_2dcommunity7rabbita2js7Error__9wrap__ffi = (op, on_ok, on_error) => { try { on_ok(op()); } catch (e) { on_error(e); } };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value9undefined = () => undefined;
function _M0TPB8MutLocalGRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__EE(param0) {
  this.val = param0;
}
function _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok.prototype.$tag = 1;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol = (n) => Object.is(typeof n, "symbol");
var _M0MP319moonbit_2dcommunity7rabbita2js7Error__10cause__ffi = (self) => self.cause;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moondesk_2dweb6bridge7InvalidE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moondesk_2dweb6bridge7InvalidE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moondesk_2dweb6bridge7InvalidE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moondesk_2dweb6bridge7InvalidE2Ok.prototype.$tag = 1;
function _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None() {}
_M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None__ = new _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None();
function _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4Some.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151.prototype.$tag = 0;
function _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None() {}
_M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__ = new _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None();
function _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4Some.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS4478State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
}
_M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS4478State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS4478State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
  this._13 = param13;
  this._14 = param14;
}
_M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS4478State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS5438State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS5438State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS5438State__1(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS5438State__1.prototype.$tag = 1;
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS5828State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS5828State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS5788State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS5788State__0.prototype.$tag = 0;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7258State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7258State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7258State__1(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7258State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7258State__2(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7258State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7258State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26, param27, param28, param29, param30, param31, param32, param33, param34) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
  this._13 = param13;
  this._14 = param14;
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
  this._25 = param25;
  this._26 = param26;
  this._27 = param27;
  this._28 = param28;
  this._29 = param29;
  this._30 = param30;
  this._31 = param31;
  this._32 = param32;
  this._33 = param33;
  this._34 = param34;
}
_M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7258State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7258State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26, param27, param28, param29, param30, param31, param32, param33, param34, param35, param36, param37, param38) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
  this._13 = param13;
  this._14 = param14;
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
  this._25 = param25;
  this._26 = param26;
  this._27 = param27;
  this._28 = param28;
  this._29 = param29;
  this._30 = param30;
  this._31 = param31;
  this._32 = param32;
  this._33 = param33;
  this._34 = param34;
  this._35 = param35;
  this._36 = param36;
  this._37 = param37;
  this._38 = param38;
}
_M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7258State__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7258State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26, param27, param28, param29, param30, param31, param32, param33, param34, param35, param36, param37, param38, param39, param40, param41, param42) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
  this._13 = param13;
  this._14 = param14;
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
  this._25 = param25;
  this._26 = param26;
  this._27 = param27;
  this._28 = param28;
  this._29 = param29;
  this._30 = param30;
  this._31 = param31;
  this._32 = param32;
  this._33 = param33;
  this._34 = param34;
  this._35 = param35;
  this._36 = param36;
  this._37 = param37;
  this._38 = param38;
  this._39 = param39;
  this._40 = param40;
  this._41 = param41;
  this._42 = param42;
}
_M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7258State__5.prototype.$tag = 5;
function _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7508State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
  this._13 = param13;
  this._14 = param14;
  this._15 = param15;
  this._16 = param16;
}
_M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7508State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7468State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7468State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7298State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7298State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS6438State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS6438State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS6438State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26, param27, param28, param29, param30, param31, param32, param33, param34, param35) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
  this._13 = param13;
  this._14 = param14;
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
  this._25 = param25;
  this._26 = param26;
  this._27 = param27;
  this._28 = param28;
  this._29 = param29;
  this._30 = param30;
  this._31 = param31;
  this._32 = param32;
  this._33 = param33;
  this._34 = param34;
  this._35 = param35;
}
_M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS6438State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS6478State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS6478State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS64719_2adefer__try_2f379(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS64719_2adefer__try_2f379.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS6478State__2(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS6478State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS4438State__0(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS4438State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS5128State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS5128State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS5268State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS5268State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS5738State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
}
_M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS5738State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS5698State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS5698State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS6528State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
  this._13 = param13;
  this._14 = param14;
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
}
_M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS6528State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7098State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7098State__0.prototype.$tag = 0;
var _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow = { method_0: _M0IP016_24default__implPB4Show6outputGsE, method_1: _M0IPC16string6StringPB4Show10to__string };
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
function _M0FP15Error22_2ato__string__default(_e) {
  return _M0FP15Error10_2amethods[_e.$tag]._0;
}
function _M0FP15Error10to__string(_e) {
  const _f = _M0FP15Error10_2amethods[_e.$tag]._1;
  return _f(_e);
}
var _M0FP15Error13_2amethods__0 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRP311moonbitlang5async9js__async7JsErrorE };
var _M0FP15Error13_2amethods__1 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRP319moonbit_2dcommunity7rabbita2js7Error__E };
var _M0FP15Error13_2amethods__2 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRPB7FailureE };
var _M0FP15Error13_2amethods__3 = { _0: "moonbitlang/core/builtin.Cancelled.Cancelled", _1: _M0FP15Error22_2ato__string__default };
var _M0FP15Error13_2amethods__4 = { _0: "vectie/moondesk-web/bridge.Invalid.Invalid", _1: _M0FP15Error22_2ato__string__default };
var _M0FP15Error10_2amethods = [_M0FP15Error13_2amethods__0, _M0FP15Error13_2amethods__1, _M0FP15Error13_2amethods__2, _M0FP15Error13_2amethods__3, _M0FP15Error13_2amethods__4];
var _M0MPB4Iter4nextN6constrS113GRP411moonbitlang5async8internal9coroutine9CoroutineE = 0;
var _M0MPB4Iter4nextN6constrS114GRP411moonbitlang5async8internal9coroutine9CoroutineE = 0;
var _M0MPB4Iter4IterN6constrS123GRP411moonbitlang5async8internal9coroutine9CoroutineE = 0;
var _M0FPC16bigint16syntax__err__str = "invalid syntax";
var _M0FPC16bigint14base__err__str = "invalid base";
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP36vectie14moondesk_2dweb6bridge7missing = _M0FP36vectie14moondesk_2dweb6bridge6global("undefined");
var _M0FPB4seed = _M0FPB12random__seed();
const _bind = [];
const _tmp = _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind, 0, 0), undefined);
const _bind$2 = [];
var _M0FPC35async8internal9coroutine9scheduler = new _M0TPC35async8internal9coroutine9Scheduler(0, undefined, _tmp, _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind$2, 0, 0), undefined));
var _M0FP411moonbitlang5async8internal9coroutine9scheduler = _M0FPC35async8internal9coroutine9scheduler;
var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS498 = 1;
const _p = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
var _M0FP36vectie14moondesk_2dweb6bridge11null__value = _p;
function _M0FPB13consume4__acc(acc, input) {
  const _p$2 = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p$2 << 17 | (_p$2 >>> 15 | 0), 668265263) | 0;
}
function _M0MPB6Hasher8consume4(self, input) {
  self.acc = _M0FPB13consume4__acc(self.acc, input);
}
function _M0MPB6Hasher13combine__uint(self, value) {
  self.acc = (self.acc >>> 0) + (4 >>> 0) | 0;
  _M0MPB6Hasher8consume4(self, value);
}
function _M0MPB18UninitializedArray21clamped__view_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, start, end) {
  const len = self.length;
  const lo = start < 0 ? 0 : start > len ? len : start;
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _end = _Some;
    hi = _end < 0 ? 0 : _end > len ? len : _end;
  }
  const hi$2 = hi > lo ? hi : lo;
  return new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, lo, hi$2);
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP411moonbitlang5async8internal9coroutine9CoroutineEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < len) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp$2 = len - 1 | 0;
    let _tmp$3 = len > 0;
    while (true) {
      const i = _tmp$2;
      const _more = _tmp$3;
      if (_more) {
        const _tmp$4 = dst_offset + i | 0;
        const _tmp$5 = src_offset + i | 0;
        if (_tmp$4 >>> 0 < dst.length) {
          dst[_tmp$4] = _tmp$5 >>> 0 < src.length ? src[_tmp$5] : $oob();
        } else {
          $oob();
        }
        _tmp$2 = i - 1 | 0;
        _tmp$3 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP411moonbitlang5async8internal9coroutine9CoroutineEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp$2;
  if (allocate_len >= 0) {
    let _tmp$3;
    if (len >= 0) {
      let _tmp$4;
      const _p$2 = src.length;
      if (src_offset >= 0 && src_offset <= (_p$2 - len | 0)) {
        _tmp$4 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$4 = false;
      }
      _tmp$3 = _tmp$4;
    } else {
      _tmp$3 = false;
    }
    _tmp$2 = _tmp$3;
  } else {
    _tmp$2 = false;
  }
  if (_tmp$2) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(src, allocate_len, src_offset, dst_offset, len);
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
function _M0MPB6Hasher12combine__int(self, value) {
  _M0MPB6Hasher13combine__uint(self, value);
}
function _M0MPB6Hasher7combineGRPC35async8internal9coroutine9CoroutineE(self, value) {
  _M0IPC35async8internal9coroutine9CoroutinePB4Hash13hash__combine(value, self);
}
function _M0MPB6Hasher7combineGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, value) {
  _M0IP411moonbitlang5async8internal9coroutine9CoroutinePB4Hash13hash__combine(value, self);
}
function _M0IP016_24default__implPB7Compare2ltGRPC16bigint6BigIntE(x, y) {
  return _M0IPC16bigint6BigIntPB7Compare7compare(x, y) < 0;
}
function _M0MPB6Hasher14Hasher_2einner(seed) {
  return new _M0TPB6Hasher((seed >>> 0) + (374761393 >>> 0) | 0);
}
function _M0MPB6Hasher6Hasher(seed$46$opt) {
  let seed;
  if (seed$46$opt === undefined) {
    seed = _M0FPB4seed;
  } else {
    const _Some = seed$46$opt;
    seed = _Some;
  }
  return _M0MPB6Hasher14Hasher_2einner(seed);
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
function _M0MPB6Hasher8finalize(self) {
  return _M0FPB13finalize__acc(self.acc);
}
function _M0IP016_24default__implPB4Hash4hashGRPC35async8internal9coroutine9CoroutineE(self) {
  const h = _M0MPB6Hasher6Hasher(undefined);
  _M0MPB6Hasher7combineGRPC35async8internal9coroutine9CoroutineE(h, self);
  return _M0MPB6Hasher8finalize(h);
}
function _M0IP016_24default__implPB4Hash4hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  const h = _M0MPB6Hasher6Hasher(undefined);
  _M0MPB6Hasher7combineGRP411moonbitlang5async8internal9coroutine9CoroutineE(h, self);
  return _M0MPB6Hasher8finalize(h);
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
      let _tmp$2;
      const _p$2 = self.charCodeAt(start);
      if (_p$2 >= 56320 && _p$2 <= 57343) {
        const _p$3 = self.charCodeAt(start - 1 | 0);
        _tmp$2 = _p$3 >= 55296 && _p$3 <= 56319;
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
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
        let _tmp$2;
        const _p$2 = self.charCodeAt(_e);
        if (_p$2 >= 56320 && _p$2 <= 57343) {
          const _p$3 = self.charCodeAt(_e - 1 | 0);
          _tmp$2 = _p$3 >= 55296 && _p$3 <= 56319;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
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
function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show10to__stringGRP311moonbitlang5async9js__async7JsErrorE(self) {
  const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IP311moonbitlang5async9js__async7JsErrorPB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  return logger.val;
}
function _M0IP016_24default__implPB4Show10to__stringGRP319moonbit_2dcommunity7rabbita2js7Error__E(self) {
  const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IP319moonbit_2dcommunity7rabbita2js7Error__PB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  return logger.val;
}
function _M0IP016_24default__implPB4Show10to__stringGRPB7FailureE(self) {
  const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB7FailurePB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  return logger.val;
}
function _M0MPB6Logger13write__objectGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, obj) {
  _M0IP319moonbit_2dcommunity7rabbita2js5ValuePB4Show6output(obj, self);
}
function _M0MPB4Iter4nextGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  const _func = self.f;
  const result = _func();
  const _bind$3 = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS114GRP411moonbitlang5async8internal9coroutine9CoroutineE;
  } else {
    if (_bind$3 === undefined) {
    } else {
      const _Some = _bind$3;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS113GRP411moonbitlang5async8internal9coroutine9CoroutineE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPB4Iter4IterGRP411moonbitlang5async8internal9coroutine9CoroutineE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS123GRP411moonbitlang5async8internal9coroutine9CoroutineE;
  }
  return new _M0TPB4IterGRP411moonbitlang5async8internal9coroutine9CoroutineE(f, size_hint$2);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string10StringView16lexical__compare(self, other) {
  const self_len = self.end - self.start | 0;
  const other_len = other.end - other.start | 0;
  const min_len = self_len < other_len ? self_len : other_len;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < min_len) {
      const x = self.str.charCodeAt(self.start + i | 0);
      const y = other.str.charCodeAt(other.start + i | 0);
      if (x !== y) {
        return x < y ? -1 : 1;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $compare_int(self_len, other_len);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0IPC16string6StringPB4Show10to__string(self) {
  return self;
}
function _M0MPC16string6String16lexical__compare(self, other) {
  return _M0MPC16string10StringView16lexical__compare(new _M0TPC16string10StringView(self, 0, self.length), new _M0TPC16string10StringView(other, 0, other.length));
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array5Array20unsafe__make__uninitGRP319moonbit_2dcommunity7rabbita2js5ValueE(len) {
  return new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(new Array(len), len);
}
function _M0MPC16option6Option6unwrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
  if (self.$tag === 0) {
    return $panic();
  } else {
    const _Some = self;
    return _Some._0;
  }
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
function _M0IPC13int3IntPB4Hash13hash__combine(self, hasher) {
  _M0MPB6Hasher12combine__int(hasher, self);
}
function _M0IPB7FailurePB4Show6output(self, logger) {
  const _Failure = self;
  const _msg = _Failure._0;
  logger.method_table.method_0(logger.self, "Failure: ");
  logger.method_table.method_0(logger.self, _msg);
}
function _M0MPC15deque5Deque9as__viewsGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  if (self.len !== 0) {
    const _buf = self.buf;
    const _head = self.head;
    const _len = self.len;
    const cap = _buf.length;
    const head_len = cap - _head | 0;
    if (head_len >= _len) {
      const _tmp$2 = _M0MPB18UninitializedArray21clamped__view_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(_buf, _head, _head + _len | 0);
      const _bind$3 = [];
      return { _0: _tmp$2, _1: new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$3, 0, 0) };
    } else {
      return { _0: _M0MPB18UninitializedArray21clamped__view_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(_buf, _head, cap), _1: _M0MPB18UninitializedArray21clamped__view_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(_buf, 0, _len - head_len | 0) };
    }
  } else {
    const _bind$3 = [];
    const _tmp$2 = new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$3, 0, 0);
    const _bind$4 = [];
    return { _0: _tmp$2, _1: new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$4, 0, 0) };
  }
}
function _M0MPC15deque5Deque27unsafe__make__and__blit__toGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, allocate_len, dst_offset) {
  if (self.len !== 0) {
    const _bind$3 = _M0MPC15deque5Deque9as__viewsGRP411moonbitlang5async8internal9coroutine9CoroutineE(self);
    const _front = _bind$3._0;
    const _back = _bind$3._1;
    const dst = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(self.buf, allocate_len, _front.end - _front.start | 0, _front.start, dst_offset);
    _M0MPB18UninitializedArray12unsafe__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(dst, dst_offset + (_front.end - _front.start | 0) | 0, self.buf, _back.start, _back.end - _back.start | 0);
    return dst;
  } else {
    return new Array(allocate_len);
  }
}
function _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(arr, capacity) {
  const len = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = len;
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? (_capacity > len ? _capacity : len) : $panic("capacity must be non-negative");
  }
  const buf = new Array(capacity$2);
  const _bind$3 = arr.end - arr.start | 0;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$3) {
      const x = arr.buf[arr.start + i | 0];
      if (i >>> 0 < buf.length) {
        buf[i] = x;
      } else {
        $oob();
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TPC15deque5DequeGRPC35async8internal9coroutine9CoroutineE(buf, len, 0);
}
function _M0MPC15deque5Deque7reallocGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  const _p$2 = self.buf;
  const old_cap = _p$2.length;
  const new_cap = old_cap === 0 ? 8 : Math.imul(old_cap, 2) | 0;
  const new_buf = _M0MPC15deque5Deque27unsafe__make__and__blit__toGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, new_cap, 0);
  self.head = 0;
  self.buf = new_buf;
}
function _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, value) {
  const _tmp$2 = self.len;
  const _p$2 = self.buf;
  if (_tmp$2 === _p$2.length) {
    _M0MPC15deque5Deque7reallocGRP411moonbitlang5async8internal9coroutine9CoroutineE(self);
  }
  const _p$3 = self.buf;
  const cap = _p$3.length;
  const _p$4 = self.head + self.len | 0;
  const write_idx = _p$4 >= cap ? _p$4 - cap | 0 : _p$4;
  const _tmp$3 = self.buf;
  if (write_idx >>> 0 < _tmp$3.length) {
    _tmp$3[write_idx] = value;
  } else {
    $oob();
  }
  self.len = self.len + 1 | 0;
}
function _M0MPC15deque5Deque10pop__frontGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  if (self.len > 0) {
    const _tmp$2 = self.buf;
    const _tmp$3 = self.head;
    const value = _tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob();
    const _p$2 = self.head + 1 | 0;
    const _p$3 = self.buf;
    const _p$4 = _p$3.length;
    self.head = _p$2 >= _p$4 ? _p$2 - _p$4 | 0 : _p$2;
    self.len = self.len - 1 | 0;
    return value;
  } else {
    return undefined;
  }
}
function _M0FPC13set21calc__grow__threshold(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function _M0FPC13set8new__setGRPC35async8internal9coroutine9CoroutineE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind$3 = capacity$2 - 1 | 0;
  const _bind$4 = _M0FPC13set21calc__grow__threshold(capacity$2);
  const _bind$5 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$6 = undefined;
  return new _M0TPC13set3SetGRPC35async8internal9coroutine9CoroutineE(_bind$5, 0, capacity$2, _bind$3, _bind$4, _bind$6, -1);
}
function _M0FPC13set21capacity__for__length(length) {
  if (length <= _M0FPC13set21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPC13set21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Set capacity overflow");
  }
}
function _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, entry) {
  const _bind$3 = self.tail;
  if (_bind$3 === -1) {
    self.head = entry;
  } else {
    const _tmp$2 = self.entries;
    const _p$2 = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
    let _tmp$3;
    if (_p$2 === undefined) {
      _tmp$3 = $panic();
    } else {
      const _p$3 = _p$2;
      _tmp$3 = _p$3;
    }
    _tmp$3.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, entry, new_idx) {
  const _bind$3 = entry.next;
  if (_bind$3 === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind$3;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx, entry) {
  let _tmp$2 = entry.psl + 1 | 0;
  let _tmp$3 = idx + 1 & self.capacity_mask;
  let _tmp$4 = entry;
  while (true) {
    const psl = _tmp$2;
    const idx$2 = _tmp$3;
    const entry$2 = _tmp$4;
    const _bind$3 = self.entries[idx$2];
    if (_bind$3 === undefined) {
      entry$2.psl = psl;
      _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind$3;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, entry$2, idx$2);
        _tmp$2 = _curr_entry.psl + 1 | 0;
        _tmp$3 = idx$2 + 1 & self.capacity_mask;
        _tmp$4 = _curr_entry;
        continue;
      } else {
        _tmp$2 = psl + 1 | 0;
        _tmp$3 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPC13set3Set20rehash__place__entryGRPC35async8internal9coroutine9CoroutineE(self, outer) {
  const hash = outer.hash;
  let _tmp$2 = 0;
  let _tmp$3 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp$2;
    const idx = _tmp$3;
    const _bind$3 = self.entries[idx];
    if (_bind$3 === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind$3;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, outer);
        return undefined;
      } else {
        _tmp$2 = psl + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPC13set21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp$2 = old_head;
  while (true) {
    const x = _tmp$2;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPC13set3Set20rehash__place__entryGRPC35async8internal9coroutine9CoroutineE(self, _e);
      _tmp$2 = next_in_chain;
      continue;
    }
  }
}
function _M0MPC13set3Set15add__with__hashGRPC35async8internal9coroutine9CoroutineE(self, key, hash) {
  let idx;
  let psl;
  _L: {
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const psl$2 = _tmp$2;
      const idx$2 = _tmp$3;
      const _bind$3 = self.entries[idx$2];
      if (_bind$3 === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
          _tmp$2 = 0;
          _tmp$3 = hash & self.capacity_mask;
          continue;
        }
        idx = idx$2;
        psl = psl$2;
        break _L;
      } else {
        const _Some = _bind$3;
        const _curr_entry = _Some;
        let _tmp$4;
        if (_curr_entry.hash === hash) {
          const _p$2 = _curr_entry.key;
          _tmp$4 = _p$2.coro_id === key.coro_id;
        } else {
          _tmp$4 = false;
        }
        if (_tmp$4) {
          return undefined;
        }
        if (psl$2 > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
            _tmp$2 = 0;
            _tmp$3 = hash & self.capacity_mask;
            continue;
          }
          _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx$2, _curr_entry);
          idx = idx$2;
          psl = psl$2;
          break _L;
        }
        _tmp$2 = psl$2 + 1 | 0;
        _tmp$3 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  const _bind$3 = self.tail;
  const _bind$4 = undefined;
  const entry = new _M0TPC13set5EntryGRPC35async8internal9coroutine9CoroutineE(_bind$3, _bind$4, psl, hash, key);
  _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, entry);
}
function _M0MPC13set3Set15add__with__hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, key, hash) {
  let idx;
  let psl;
  _L: {
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const psl$2 = _tmp$2;
      const idx$2 = _tmp$3;
      const _bind$3 = self.entries[idx$2];
      if (_bind$3 === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
          _tmp$2 = 0;
          _tmp$3 = hash & self.capacity_mask;
          continue;
        }
        idx = idx$2;
        psl = psl$2;
        break _L;
      } else {
        const _Some = _bind$3;
        const _curr_entry = _Some;
        let _tmp$4;
        if (_curr_entry.hash === hash) {
          const _p$2 = _curr_entry.key;
          _tmp$4 = _p$2.coro_id === key.coro_id;
        } else {
          _tmp$4 = false;
        }
        if (_tmp$4) {
          return undefined;
        }
        if (psl$2 > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
            _tmp$2 = 0;
            _tmp$3 = hash & self.capacity_mask;
            continue;
          }
          _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx$2, _curr_entry);
          idx = idx$2;
          psl = psl$2;
          break _L;
        }
        _tmp$2 = psl$2 + 1 | 0;
        _tmp$3 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  const _bind$3 = self.tail;
  const _bind$4 = undefined;
  const entry = new _M0TPC13set5EntryGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$3, _bind$4, psl, hash, key);
  _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, entry);
}
function _M0MPC13set3Set6insertGRPC35async8internal9coroutine9CoroutineE(self, key) {
  _M0MPC13set3Set15add__with__hashGRPC35async8internal9coroutine9CoroutineE(self, key, _M0IP016_24default__implPB4Hash4hashGRPC35async8internal9coroutine9CoroutineE(key));
}
function _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, key) {
  _M0MPC13set3Set15add__with__hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, key, _M0IP016_24default__implPB4Hash4hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(key));
}
function _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPC13set21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPC13set21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPC13set8new__setGRPC35async8internal9coroutine9CoroutineE(capacity$2);
  const _bind$3 = arr.end - arr.start | 0;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPC13set3Set6insertGRPC35async8internal9coroutine9CoroutineE(m, e);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPC13set3Set3SetGRP411moonbitlang5async8internal9coroutine9CoroutineE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPC13set21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPC13set21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPC13set8new__setGRPC35async8internal9coroutine9CoroutineE(capacity$2);
  const _bind$3 = arr.end - arr.start | 0;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(m, e);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPC13set3Set13remove__entryGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, entry) {
  const _bind$3 = entry.prev;
  if (_bind$3 === -1) {
    self.head = entry.next;
  } else {
    const _tmp$2 = self.entries;
    const _p$2 = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
    let _tmp$3;
    if (_p$2 === undefined) {
      _tmp$3 = $panic();
    } else {
      const _p$3 = _p$2;
      _tmp$3 = _p$3;
    }
    _tmp$3.next = entry.next;
  }
  const _bind$4 = entry.next;
  if (_bind$4 === undefined) {
    self.tail = entry.prev;
    return;
  } else {
    const _Some = _bind$4;
    const _next = _Some;
    _next.prev = entry.prev;
    return;
  }
}
function _M0MPC13set3Set11shift__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, idx) {
  let _tmp$2 = idx;
  while (true) {
    const cur = _tmp$2;
    const next = cur + 1 & self.capacity_mask;
    _L: {
      const _bind$3 = self.entries[next];
      if (_bind$3 === undefined) {
        break _L;
      } else {
        const _Some = _bind$3;
        const _x = _Some;
        const _x$2 = _x.psl;
        if (_x$2 === 0) {
          break _L;
        } else {
          _x.psl = _x.psl - 1 | 0;
          _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, _x, cur);
          _tmp$2 = next;
          continue;
        }
      }
    }
    self.entries[cur] = undefined;
    return;
  }
}
function _M0MPC13set3Set6removeGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, key) {
  const hash = _M0IP016_24default__implPB4Hash4hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(key);
  let _tmp$2 = 0;
  let _tmp$3 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp$2;
    const idx = _tmp$3;
    const _bind$3 = self.entries[idx];
    if (_bind$3 === undefined) {
      return;
    } else {
      const _Some = _bind$3;
      const _entry = _Some;
      let _tmp$4;
      if (_entry.hash === hash) {
        const _p$2 = _entry.key;
        _tmp$4 = _p$2.coro_id === key.coro_id;
      } else {
        _tmp$4 = false;
      }
      if (_tmp$4) {
        _M0MPC13set3Set13remove__entryGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, _entry);
        _M0MPC13set3Set11shift__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, idx);
        self.size = self.size - 1 | 0;
        return;
      }
      if (i > _entry.psl) {
        return;
      }
      _tmp$2 = i + 1 | 0;
      _tmp$3 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPC13set3Set4iterGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPC13set5EntryGRP411moonbitlang5async8internal9coroutine9CoroutineEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGRP411moonbitlang5async8internal9coroutine9CoroutineE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind$3 = curr_entry.val;
        if (_bind$3 === undefined) {
          break _L;
        } else {
          const _Some = _bind$3;
          const _x = _Some;
          const _key = _x.key;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return _key;
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0IPC35async8internal9coroutine9CoroutinePB4Hash13hash__combine(self, hasher) {
  _M0IPC13int3IntPB4Hash13hash__combine(self.coro_id, hasher);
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
    const _bind$3 = _M0FPC16bigint11syntax__errGuE();
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
  }
  let acc = 0n;
  const _bind$3 = _M0FPC16bigint11pow2__shift(radix);
  if (_bind$3 === undefined) {
    const base = _M0MPC16bigint6BigInt9from__int(radix);
    let _tmp$2 = start;
    while (true) {
      const i = _tmp$2;
      if (i < len) {
        _L: {
          _L$2: {
            const _bind$4 = _M0FPC16bigint17digit__from__char(str.str.charCodeAt(str.start + i | 0));
            if (_bind$4 === undefined) {
              break _L$2;
            } else {
              const _Some = _bind$4;
              const _digit = _Some;
              if (_digit < radix) {
                acc = _M0IPC16bigint6BigIntPB3Add3add(_M0IPC16bigint6BigIntPB3Mul3mul(acc, base), _M0MPC16bigint6BigInt9from__int(_digit));
              } else {
                break _L$2;
              }
            }
            break _L;
          }
          const _bind$4 = _M0FPC16bigint11syntax__errGuE();
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  } else {
    const _Some = _bind$3;
    const _shift = _Some;
    let _tmp$2 = start;
    while (true) {
      const i = _tmp$2;
      if (i < len) {
        _L: {
          _L$2: {
            const _bind$4 = _M0FPC16bigint17digit__from__char(str.str.charCodeAt(str.start + i | 0));
            if (_bind$4 === undefined) {
              break _L$2;
            } else {
              const _Some$2 = _bind$4;
              const _digit = _Some$2;
              if (_digit < radix) {
                acc = _M0IPC16bigint6BigIntPB5BitOr3lor(_M0IPC16bigint6BigIntPB3Shl3shl(acc, _shift), _M0MPC16bigint6BigInt9from__int(_digit));
              } else {
                break _L$2;
              }
            }
            break _L;
          }
          const _bind$4 = _M0FPC16bigint11syntax__errGuE();
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
        }
        _tmp$2 = i + 1 | 0;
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
    const _bind$3 = _M0FPC16bigint9base__errGuE();
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
  }
  if ((str.end - str.start | 0) === 0) {
    const _bind$3 = _M0FPC16bigint11syntax__errGuE();
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
  }
  const _bind$3 = str.str.charCodeAt(str.start + ((str.end - str.start | 0) - 1 | 0) | 0);
  if (_bind$3 >= 48 && _bind$3 <= 57) {
  } else {
    if (_bind$3 >= 65 && _bind$3 <= 90) {
    } else {
      if (_bind$3 >= 97 && _bind$3 <= 122) {
      } else {
        const _bind$4 = _M0FPC16bigint11syntax__errGuE();
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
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
          const _bind$4 = _M0FPC16bigint11syntax__errGuE();
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
        }
        break _L;
      }
      const _bind$4 = _M0FPC16bigint11syntax__errGuE();
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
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
  const _bind$4 = _M0MPC16bigint6BigInt17js__parse__string(str.str, str.start, str.start + (str.end - str.start | 0) | 0, base, (value) => new _M0DTPC16option6OptionGRPC16bigint6BigIntE4Some(value), _M0DTPC16option6OptionGRPC16bigint6BigIntE4None__);
  if (_bind$4.$tag === 1) {
    const _Some = _bind$4;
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
function _M0FP411moonbitlang5async8internal9coroutine18current__coroutine() {
  const _p$2 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
  if (_p$2 === undefined) {
    return $panic();
  } else {
    const _p$3 = _p$2;
    return _p$3;
  }
}
function _M0FP411moonbitlang5async8internal9coroutine29has__immediately__ready__task() {
  const _p$2 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later;
  return !(_p$2.len === 0);
}
function _M0FP411moonbitlang5async8internal9coroutine10reschedule() {
  const _p$2 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later;
  const n = _p$2.len;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < n) {
      const _bind$3 = _M0MPC15deque5Deque10pop__frontGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later);
      if (_bind$3 === undefined) {
        return;
      } else {
        const _Some = _bind$3;
        const _coro = _Some;
        _coro.ready = false;
        const _bind$4 = _coro.state;
        if (_bind$4.$tag === 4) {
          const _Suspend = _bind$4;
          const _cont = _Suspend._0;
          _coro.state = _M0DTP411moonbitlang5async8internal9coroutine5State7Running__;
          const last_coro = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
          _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro = _coro;
          if (_coro.cancelled && !_coro.shielded) {
            _cont(1);
          } else {
            _cont(0);
          }
          _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro = last_coro;
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0IP411moonbitlang5async8internal9coroutine9CoroutinePB4Hash13hash__combine(self, hasher) {
  _M0IPC13int3IntPB4Hash13hash__combine(self.coro_id, hasher);
}
function _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(self) {
  if (!self.ready) {
    const _bind$3 = self.state;
    if (_bind$3.$tag === 4) {
      self.ready = true;
      _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later, self);
      return;
    } else {
      return;
    }
  } else {
    return;
  }
}
function _M0MP411moonbitlang5async8internal9coroutine9Coroutine6cancel(self) {
  self.cancelled = true;
  if (!self.shielded) {
    _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(self);
    return;
  } else {
    return;
  }
}
function _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancel(_cont) {
  const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
  if (_bind$3 === undefined) {
    return $panic();
  } else {
    const _Some = _bind$3;
    const _coro = _Some;
    if (_coro.cancelled && !_coro.shielded) {
      return _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS498;
    }
    const _bind$4 = _coro.state;
    if (_bind$4.$tag === 3) {
      _coro.state = new _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(_cont);
    } else {
      $panic();
    }
    return undefined;
  }
}
function _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS504(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  if (_cont_param === 0) {
    return new _M0DTPC16result6ResultGOuRPB9CancelledE2Ok(undefined);
  } else {
    return new _M0DTPC16result6ResultGOuRPB9CancelledE3Err(_M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled__);
  }
}
function _M0FP411moonbitlang5async8internal9coroutine7suspend(_cont, _err_cont) {
  const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancel((_cont_param) => {
    let _err;
    _L: {
      const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS504(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_cont_param));
      let _bind$5;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _bind$5 = _ok._0;
      } else {
        const _err$2 = _bind$4;
        _err = _err$2._0;
        break _L;
      }
      if (_bind$5 === -1) {
        return;
      } else {
        const _Some = _bind$5;
        const _payload = _Some;
        _cont(_payload);
        return;
      }
    }
    _err_cont(_err);
  });
  if (_bind$3 === undefined) {
    return new _M0DTPC16result6ResultGOuRPB9CancelledE2Ok(-1);
  } else {
    const _Some = _bind$3;
    const _payload = _Some;
    return _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS504(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_payload));
  }
}
function _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS518(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const coro = _State_0._1;
        const _it = _M0MPC13set3Set4iterGRP411moonbitlang5async8internal9coroutine9CoroutineE(coro.downstream);
        while (true) {
          const _bind$3 = _M0MPB4Iter4nextGRP411moonbitlang5async8internal9coroutine9CoroutineE(_it);
          if (_bind$3 === undefined) {
            break;
          } else {
            const _Some = _bind$3;
            const _coro = _Some;
            _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(_coro);
            continue;
          }
        }
        return _M0MPC13set3Set6removeGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros, coro);
      }
      case 1: {
        const _$42$try$47$98 = _state$2;
        const coro$2 = _$42$try$47$98._1;
        const _try_err = _$42$try$47$98._0;
        coro$2.state = new _M0DTP411moonbitlang5async8internal9coroutine5State4Fail(_try_err);
        _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(undefined, coro$2);
        continue _L;
      }
      case 2: {
        const _State_2 = _state$2;
        const coro$3 = _State_2._1;
        const _bind$3 = coro$3.state;
        if (_bind$3.$tag === 3) {
          coro$3.state = _M0DTP411moonbitlang5async8internal9coroutine5State4Done__;
          _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(undefined, coro$3);
          continue _L;
        } else {
          _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(undefined, coro$3);
          continue _L;
        }
      }
      default: {
        const _$42$cancellation_handler$47$101 = _state$2;
        const coro$4 = _$42$cancellation_handler$47$101._1;
        const _err = _$42$cancellation_handler$47$101._0;
        if (_err.$tag === 3) {
          coro$4.state = _M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled__;
          _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(undefined, coro$4);
          continue _L;
        } else {
          _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27011_2atry_2f98(_err, coro$4);
          continue _L;
        }
      }
    }
  }
}
function _M0FP411moonbitlang5async8internal9coroutine5spawn(f, loc) {
  _M0FP411moonbitlang5async8internal9coroutine9scheduler.coro_id = _M0FP411moonbitlang5async8internal9coroutine9scheduler.coro_id + 1 | 0;
  const _bind$3 = _M0DTP411moonbitlang5async8internal9coroutine5State7Running__;
  const _bind$4 = [];
  const _bind$5 = _M0MPC13set3Set3SetGRP411moonbitlang5async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$4, 0, 0), undefined);
  const _bind$6 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.coro_id;
  const coro = new _M0TP411moonbitlang5async8internal9coroutine9Coroutine(_bind$6, _bind$3, false, false, true, _bind$5, loc);
  const run = (_discard_) => {
    let _err;
    _L: {
      _L$2: {
        const _bind$7 = f((_cont_param) => {
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS518(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_cont_param, coro));
          if (_bind$8 === -1) {
            return;
          } else {
            return;
          }
        }, (_cont_param) => {
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS518(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_cont_param, coro));
          if (_bind$8 === -1) {
            return;
          } else {
            return;
          }
        });
        let _bind$8;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _bind$8 = _ok._0;
        } else {
          const _err$2 = _bind$7;
          _err = _err$2._0;
          break _L$2;
        }
        if (_bind$8 === -1) {
        } else {
          const _Some = _bind$8;
          const _payload = _Some;
          _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS518(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_payload, coro));
        }
        break _L;
      }
      _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS518(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_err, coro));
    }
  };
  coro.state = new _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(run);
  _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later, coro);
  _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros, coro);
  return coro;
}
function _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS558GuE(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _$42$cancellation_handler$47$167 = _state$2;
        const _err = _$42$cancellation_handler$47$167._0;
        if (_err.$tag === 3) {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok($panic());
        } else {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE3Err(_err);
        }
      }
      case 1: {
        const _$42$defer_try$47$162 = _state$2;
        const _defer = _$42$defer_try$47$162._1;
        const _err$2 = _$42$defer_try$47$162._0;
        _defer();
        _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_err$2);
        continue _L;
      }
      default: {
        const _State_2 = _state$2;
        const _defer$2 = _State_2._1;
        const _cont_param = _State_2._0;
        _defer$2();
        return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(_cont_param);
      }
    }
  }
}
function _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelGuE(f, _cont, _err_cont) {
  const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
  if (_bind$3 === undefined) {
    return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok($panic());
  } else {
    const _Some = _bind$3;
    const _coro = _Some;
    if (_coro.shielded) {
      let _err;
      _L: {
        const _bind$4 = f(_cont, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS558GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_cont_param));
            let _bind$6;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _bind$6 = _ok._0;
            } else {
              const _err$3 = _bind$5;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$6 === -1) {
              return;
            } else {
              const _Some$2 = _bind$6;
              const _payload = _Some$2;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$5 === -1) {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
        } else {
          const _Some$2 = _bind$5;
          const _payload = _Some$2;
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(_payload);
        }
      }
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS558GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_err));
    } else {
      _coro.shielded = true;
      const _defer = () => {
        _coro.shielded = false;
      };
      let _err;
      _L: {
        const _bind$4 = f((_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS558GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_cont_param, _defer));
            let _bind$6;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _bind$6 = _ok._0;
            } else {
              const _err$3 = _bind$5;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$6 === -1) {
              return;
            } else {
              const _Some$2 = _bind$6;
              const _payload = _Some$2;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS558GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_cont_param, _defer));
            let _bind$6;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _bind$6 = _ok._0;
            } else {
              const _err$3 = _bind$5;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$6 === -1) {
              return;
            } else {
              const _Some$2 = _bind$6;
              const _payload = _Some$2;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$5 === -1) {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
        } else {
          const _Some$2 = _bind$5;
          const _payload = _Some$2;
          return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS558GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_payload, _defer));
        }
      }
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS558GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_err, _defer));
    }
  }
}
function _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS600GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
  if (_state.$tag === 0) {
    const _$42$cancellation_handler$47$176 = _state;
    const _err = _$42$cancellation_handler$47$176._0;
    if (_err.$tag === 3) {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
    }
  } else {
    const _State_1 = _state;
    const _cont_param = _State_1._0;
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_cont_param));
  }
}
function _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationGRP319moonbit_2dcommunity7rabbita2js5ValueE(f, _cont, _err_cont) {
  let _err;
  _L: {
    const _bind$3 = f((_cont_param) => {
      let _err$2;
      _L$2: {
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS600GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$3 = _bind$4;
          _err$2 = _err$3._0;
          break _L$2;
        }
        if (_bind$5 === undefined) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err$2);
    }, (_cont_param) => {
      let _err$2;
      _L$2: {
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS600GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_cont_param));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$3 = _bind$4;
          _err$2 = _err$3._0;
          break _L$2;
        }
        if (_bind$5 === undefined) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err$2);
    });
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      const _err$2 = _bind$3;
      _err = _err$2._0;
      break _L;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS600GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload));
    } else {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
    }
  }
  return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS600GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_err));
}
function _M0FP411moonbitlang5async8internal11event__loop10reschedule() {
  const _p$2 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros;
  if (!(_p$2.size === 0)) {
    _M0FP411moonbitlang5async8internal9coroutine10reschedule();
    if (_M0FP411moonbitlang5async8internal9coroutine29has__immediately__ready__task()) {
      _M0FP411moonbitlang5async8internal11event__loop12set__timeout(0, _M0FP411moonbitlang5async8internal11event__loop10reschedule);
      return;
    } else {
      return;
    }
  } else {
    return;
  }
}
function _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS623GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _$42$defer_try$47$94 = _state$2;
        const _defer = _$42$defer_try$47$94._1;
        const _err = _$42$defer_try$47$94._0;
        _defer();
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
      }
      case 1: {
        const _State_1 = _state$2;
        const _defer$2 = _State_1._2;
        const waiter = _State_1._1;
        const _bind$3 = waiter.err;
        let _defer_result;
        if (_bind$3 === undefined) {
          _defer_result = _M0MPC16option6Option6unwrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(waiter.ret);
        } else {
          const _Some = _bind$3;
          const _err$2 = _Some;
          _tmp$2 = new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err$2, _defer$2);
          continue _L;
        }
        _defer$2();
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_defer_result));
      }
      default: {
        const _$42$defer_try$47$95 = _state$2;
        const _defer$3 = _$42$defer_try$47$95._2;
        const controller = _$42$defer_try$47$95._1;
        const _err$2 = _$42$defer_try$47$95._0;
        _M0MP311moonbitlang5async9js__async15AbortController5abort(controller);
        _tmp$2 = new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err$2, _defer$3);
        continue _L;
      }
    }
  }
}
function _M0MP311moonbitlang5async9js__async7Promise4waitGRP319moonbit_2dcommunity7rabbita2js5ValueE(promise, abort_controller, _cont, _err_cont) {
  const waiter = new _M0TP311moonbitlang5async9js__async13PromiseWaiterGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP411moonbitlang5async8internal9coroutine18current__coroutine(), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, undefined);
  const resolve = (value) => {
    waiter.ret = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(value);
    const _bind$3 = waiter.coro;
    if (_bind$3 === undefined) {
      return;
    } else {
      const _Some = _bind$3;
      const _coro = _Some;
      _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(_coro);
      _M0FP411moonbitlang5async8internal11event__loop10reschedule();
      return;
    }
  };
  const reject = (err) => {
    waiter.err = new _M0DTPC15error5Error51moonbitlang_2fasync_2fjs__async_2eJsError_2eJsError(err);
    const _bind$3 = waiter.coro;
    if (_bind$3 === undefined) {
      return;
    } else {
      const _Some = _bind$3;
      const _coro = _Some;
      _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(_coro);
      _M0FP411moonbitlang5async8internal11event__loop10reschedule();
      return;
    }
  };
  _M0MP311moonbitlang5async9js__async7JsValue4then(promise, resolve, reject);
  const _defer = () => {
    waiter.coro = undefined;
  };
  if (abort_controller.$tag === 1) {
    const _Some = abort_controller;
    const _controller = _Some._0;
    let _err;
    _L: {
      const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine7suspend((_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS623GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some$2 = _tmp$3;
            const _payload = _Some$2._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      }, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS623GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_cont_param, _controller, _defer));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some$2 = _tmp$3;
            const _payload = _Some$2._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      });
      let _bind$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _bind$4 = _ok._0;
      } else {
        const _err$2 = _bind$3;
        _err = _err$2._0;
        break _L;
      }
      if (_bind$4 === -1) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      } else {
        const _Some$2 = _bind$4;
        const _payload = _Some$2;
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS623GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS623GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_err, _controller, _defer));
  } else {
    let _err;
    _L: {
      const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelGuE((_cont$2, _err_cont$2) => _M0FP411moonbitlang5async8internal9coroutine7suspend(_cont$2, _err_cont$2), (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS623GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some = _tmp$3;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      }, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS623GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_cont_param, _defer));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some = _tmp$3;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      });
      let _bind$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _bind$4 = _ok._0;
      } else {
        const _err$2 = _bind$3;
        _err = _err$2._0;
        break _L;
      }
      if (_bind$4 === -1) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      } else {
        const _Some = _bind$4;
        const _payload = _Some;
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS623GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS623GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err, _defer));
  }
}
function _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS689GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _$42$defer_try$47$148 = _state$2;
        const _defer = _$42$defer_try$47$148._1;
        const _err = _$42$defer_try$47$148._0;
        _defer();
        return new _M0DTPC16result6ResultGOuRPC15error5ErrorE3Err(_err);
      }
      case 1: {
        const _State_1 = _state$2;
        const _defer$2 = _State_1._1;
        const _cont_param = _State_1._0;
        _defer$2();
        return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(_cont_param);
      }
      case 2: {
        const _$42$try$47$153 = _state$2;
        const _defer$3 = _$42$try$47$153._2;
        const reject = _$42$try$47$153._1;
        const _try_err = _$42$try$47$153._0;
        if (_try_err.$tag === 3) {
          _tmp$2 = new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE19_2adefer__try_2f148(_try_err, _defer$3);
          continue _L;
        } else {
          _tmp$2 = new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(reject(_M0FP15Error10to__string(_try_err)), _defer$3);
          continue _L;
        }
      }
      default: {
        const _State_3 = _state$2;
        const _defer$4 = _State_3._3;
        const reject$2 = _State_3._2;
        const resolve = _State_3._1;
        const _cont_param$2 = _State_3._0;
        if (_cont_param$2.$tag === 0) {
          _tmp$2 = new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(reject$2(_M0MP311moonbitlang5async9js__async7JsValue12abort__error()), _defer$4);
          continue _L;
        } else {
          const _Some = _cont_param$2;
          const _ret = _Some._0;
          _tmp$2 = new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(resolve(_ret), _defer$4);
          continue _L;
        }
      }
    }
  }
}
function _M0MP311moonbitlang5async9js__async7Promise11from__asyncGRP319moonbit_2dcommunity7rabbita2js5ValueE(f, abort_signal) {
  const promise = _M0MP311moonbitlang5async9js__async7JsValue12new__promise((resolve, reject) => {
    _M0FP411moonbitlang5async8internal9coroutine5spawn((_cont, _err_cont) => {
      const coro = _M0FP411moonbitlang5async8internal9coroutine18current__coroutine();
      const abort_handler = () => {
        _M0MP411moonbitlang5async8internal9coroutine9Coroutine6cancel(coro);
      };
      if (abort_signal.$tag === 1) {
        const _Some = abort_signal;
        const _signal = _Some._0;
        _M0MP311moonbitlang5async9js__async11AbortSignal9on__abort(_signal, abort_handler);
      }
      const _defer = () => {
        if (abort_signal.$tag === 1) {
          const _Some = abort_signal;
          const _signal = _Some._0;
          _M0MP311moonbitlang5async9js__async11AbortSignal23remove__abort__listener(_signal, abort_handler);
          return;
        } else {
          return;
        }
      };
      if (abort_signal.$tag === 1) {
        const _Some = abort_signal;
        const _signal = _Some._0;
        if (_M0MP311moonbitlang5async9js__async11AbortSignal7aborted(_signal)) {
          _M0MP411moonbitlang5async8internal9coroutine9Coroutine6cancel(coro);
        }
      }
      let _err;
      _L: {
        const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationGRP319moonbit_2dcommunity7rabbita2js5ValueE(f, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS689GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_cont_param, resolve, reject, _defer));
            let _bind$5;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _bind$5 = _ok._0;
            } else {
              const _err$3 = _bind$4;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$5 === -1) {
              return;
            } else {
              const _Some = _bind$5;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS689GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_cont_param, reject, _defer));
            let _bind$5;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _bind$5 = _ok._0;
            } else {
              const _err$3 = _bind$4;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$5 === -1) {
              return;
            } else {
              const _Some = _bind$5;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _bind$4 = _ok._0;
        } else {
          const _err$2 = _bind$3;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$4 === undefined) {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
        } else {
          const _Some = _bind$4;
          const _payload = _Some;
          return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS689GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_payload, resolve, reject, _defer));
        }
      }
      return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS689GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_err, reject, _defer));
    }, "src/js_async/js_async.mbt:215:13-239:7@moonbitlang/async");
  });
  _M0FP411moonbitlang5async8internal11event__loop10reschedule();
  return promise;
}
function _M0IP311moonbitlang5async9js__async7JsErrorPB4Show6output(self, logger) {
  const _JsError = self;
  const _value = _JsError._0;
  logger.method_table.method_4(logger.self, { self: _M0MP311moonbitlang5async9js__async7JsValue10to__string(_value), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value4castGORP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
  return self;
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value4castGRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
  return self;
}
function _M0IP319moonbit_2dcommunity7rabbita2js5ValuePB4Show6output(self, logger) {
  logger.method_table.method_0(logger.self, _M0MP319moonbit_2dcommunity7rabbita2js5Value10to__string(self));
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
function _M0MP319moonbit_2dcommunity7rabbita2js7Error__12wrap_2einnerGORP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok) {
  const res = new _M0TPB8MutLocalGRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__EE(new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(_M0MP319moonbit_2dcommunity7rabbita2js5Value9undefined()));
  _M0MP319moonbit_2dcommunity7rabbita2js7Error__9wrap__ffi(op, (v) => {
    res.val = new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(v);
  }, (e) => {
    res.val = new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(new _M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__(e));
  });
  const _bind$3 = res.val;
  if (_bind$3.$tag === 1) {
    const _Ok = _bind$3;
    const _v = _Ok._0;
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(map_ok(_v));
  } else {
    const _Err = _bind$3;
    const _e = _Err._0;
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(_e);
  }
}
function _M0MP319moonbit_2dcommunity7rabbita2js7Error__12wrap_2einnerGRP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok) {
  const res = new _M0TPB8MutLocalGRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__EE(new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(_M0MP319moonbit_2dcommunity7rabbita2js5Value9undefined()));
  _M0MP319moonbit_2dcommunity7rabbita2js7Error__9wrap__ffi(op, (v) => {
    res.val = new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(v);
  }, (e) => {
    res.val = new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(new _M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__(e));
  });
  const _bind$3 = res.val;
  if (_bind$3.$tag === 1) {
    const _Ok = _bind$3;
    const _v = _Ok._0;
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(map_ok(_v));
  } else {
    const _Err = _bind$3;
    const _e = _Err._0;
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(_e);
  }
}
function _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGORP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok$46$opt) {
  let map_ok;
  if (map_ok$46$opt === undefined) {
    map_ok = _M0MP319moonbit_2dcommunity7rabbita2js5Value4castGORP319moonbit_2dcommunity7rabbita2js5ValueE;
  } else {
    const _Some = map_ok$46$opt;
    map_ok = _Some;
  }
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__12wrap_2einnerGORP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok);
}
function _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok$46$opt) {
  let map_ok;
  if (map_ok$46$opt === undefined) {
    map_ok = _M0MP319moonbit_2dcommunity7rabbita2js5Value4castGRP319moonbit_2dcommunity7rabbita2js5ValueE;
  } else {
    const _Some = map_ok$46$opt;
    map_ok = _Some;
  }
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__12wrap_2einnerGRP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok);
}
function _M0MP319moonbit_2dcommunity7rabbita2js6Object3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
}
function _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE() {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value4null();
}
function _M0MP319moonbit_2dcommunity7rabbita2js7Error__5cause(self) {
  const _Error_ = self;
  const _inner = _Error_._0;
  const cause = _M0MP319moonbit_2dcommunity7rabbita2js7Error__10cause__ffi(_inner);
  return !_M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(cause) ? new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(cause) : _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
}
function _M0IP319moonbit_2dcommunity7rabbita2js7Error__PB4Show6output(self, logger) {
  logger.method_table.method_0(logger.self, "@js.Error: ");
  const _Error_ = self;
  const _inner = _Error_._0;
  _M0MPB6Logger13write__objectGRP319moonbit_2dcommunity7rabbita2js5ValueE(logger, _inner);
  const _bind$3 = _M0MP319moonbit_2dcommunity7rabbita2js7Error__5cause(self);
  if (_bind$3.$tag === 1) {
    const _Some = _bind$3;
    const _cause_inner = _Some._0;
    logger.method_table.method_0(logger.self, "\n  caused by:\n");
    _M0MPB6Logger13write__objectGRP319moonbit_2dcommunity7rabbita2js5ValueE(logger, _cause_inner);
    return;
  } else {
    return;
  }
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
function _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(item) ? new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(item) : f();
}
function _M0FP36vectie14moondesk_2dweb6bridge11alternative(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(item) ? item : f();
}
function _M0FP36vectie14moondesk_2dweb6bridge8or__else(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge7present(item) ? item : f();
}
function _M0FP36vectie14moondesk_2dweb6bridge9and__thenHRPC15error5Error(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(item) ? f() : new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(item);
}
function _M0FP36vectie14moondesk_2dweb6bridge9and__then(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(item) ? f() : item;
}
function _M0FP36vectie14moondesk_2dweb6bridge9defaulted(item, f) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) ? f() : item;
}
function _M0FP36vectie14moondesk_2dweb6bridge6object(items) {
  const obj = _M0MP319moonbit_2dcommunity7rabbita2js6Object3new();
  const _bind$3 = items.len;
  const _bind$4 = items.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const _foreach_element = _bind$4[_];
      const _k = _foreach_element._0;
      const _v = _foreach_element._1;
      _M0MP319moonbit_2dcommunity7rabbita2js6Object3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(obj, _k, _v);
      _tmp$2 = _ + 1 | 0;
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
    let _tmp$2 = 0;
    while (true) {
      const _p$4 = _tmp$2;
      if (_p$4 < _p$2) {
        const _p$5 = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(items, _p$4);
        _p$3.buf[_p$4] = _p$5;
        _tmp$2 = _p$4 + 1 | 0;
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
function _M0FP36vectie14moondesk_2dweb6bridge4kind(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(item) ? "string" : _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(item) ? "boolean" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(item) ? "number" : _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) ? "undefined" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol(item) ? "symbol" : _M0FP36vectie14moondesk_2dweb6bridge7present(_M0FP36vectie14moondesk_2dweb6bridge3get(item, "call")) ? "function" : "object";
}
function _M0FP36vectie14moondesk_2dweb6bridge7attempt(action) {
  let result;
  let _try_err;
  _L: {
    _L$2: {
      const _bind$3 = _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGORP319moonbit_2dcommunity7rabbita2js5ValueE(() => {
        const _p$2 = action();
        return _p$2;
      }, undefined);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        result = _ok._0;
      } else {
        const _err = _bind$3;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    const _Error_ = _try_err;
    const _cause = _Error_._0;
    return new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(_cause);
  }
  return new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok(result);
}
function _M0FP36vectie14moondesk_2dweb6bridge7checked(action) {
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(action, undefined);
}
function _M0FP36vectie14moondesk_2dweb6bridge7invalid(error) {
  return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moondesk_2dweb6bridge7InvalidE3Err(new _M0DTPC15error5Error52vectie_2fmoondesk_2dweb_2fbridge_2eInvalid_2eInvalid(error));
}
function _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS889(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "0"))) {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "1")));
  } else {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "1"));
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge4wait(action, _cont, _err_cont) {
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7checked(action);
  let _tmp$3;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$3 = _ok._0;
  } else {
    return _bind$3;
  }
  const promise = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "resolve", [_tmp$3]);
  const _p$2 = (data) => _M0FP36vectie14moondesk_2dweb6bridge4list([true, data]);
  const _p$3 = (cause) => _M0FP36vectie14moondesk_2dweb6bridge4list([false, cause]);
  const guarded = _M0FP36vectie14moondesk_2dweb6bridge4call(promise, "then", [_p$2, _p$3]);
  const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitGRP319moonbit_2dcommunity7rabbita2js5ValueE(guarded, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None__, (_cont_param) => {
    let _err;
    _L: {
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS889(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_cont_param));
      let _tmp$4;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$4 = _ok._0;
      } else {
        const _err$2 = _bind$5;
        _err = _err$2._0;
        break _L;
      }
      const _tmp$5 = _tmp$4;
      if (_tmp$5.$tag === 1) {
        const _Some = _tmp$5;
        const _payload = _Some._0;
        _cont(_payload);
        return;
      } else {
        return;
      }
    }
    _err_cont(_err);
  }, _err_cont);
  let _tmp$4;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$4 = _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$5 = _tmp$4;
  if (_tmp$5.$tag === 1) {
    const _Some = _tmp$5;
    const _payload = _Some._0;
    return _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS889(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS908(_state) {
  const _$42$try$47$151 = _state;
  const _try_err = _$42$try$47$151._0;
  let cause;
  _L: {
    switch (_try_err.$tag) {
      case 3: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_try_err);
      }
      case 1: {
        const _Error_ = _try_err;
        const _cause = _Error_._0;
        cause = _cause;
        break _L;
      }
      case 4: {
        const _Invalid = _try_err;
        const _cause$2 = _Invalid._0;
        cause = _cause$2;
        break _L;
      }
      default: {
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$2 = _M0FP15Error10to__string(_try_err);
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6reject(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$2]))));
      }
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6reject(cause)));
}
function _M0FP36vectie14moondesk_2dweb6bridge7promise(action) {
  const _p$2 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncGRP319moonbit_2dcommunity7rabbita2js5ValueE((_cont, _err_cont) => {
    let _err;
    _L: {
      const _bind$3 = action(_cont, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS908(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_cont_param));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some = _tmp$3;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      });
      let _tmp$2;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$2 = _ok._0;
      } else {
        const _err$2 = _bind$3;
        _err = _err$2._0;
        break _L;
      }
      const _tmp$3 = _tmp$2;
      if (_tmp$3.$tag === 1) {
        const _Some = _tmp$3;
        const _payload = _Some._0;
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_payload));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS908(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_err));
  }, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__);
  return _p$2;
}
function _M0FP36vectie14moondesk_2dweb6bridge5exact(a, b, operation) {
  let left;
  let _try_err;
  _L: {
    _L$2: {
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge4text(a);
      const _bind$4 = _M0FPC16string21parse__bigint_2einner(new _M0TPC16string10StringView(_bind$3, 0, _bind$3.length), 10);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        left = _ok._0;
      } else {
        const _err = _bind$4;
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
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge4text(b);
      const _bind$4 = _M0FPC16string21parse__bigint_2einner(new _M0TPC16string10StringView(_bind$3, 0, _bind$3.length), 10);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        right = _ok._0;
      } else {
        const _err = _bind$4;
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
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("BigInt");
  const _p$2 = _M0MPC16bigint6BigInt18to__string_2einner(n, 10);
  return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$2]);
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
function _M0FP36vectie14moondesk_2dweb6bridge12loose__equal(a, b) {
  return !_M0FP36vectie14moondesk_2dweb6bridge7present(a) || !_M0FP36vectie14moondesk_2dweb6bridge7present(b) ? !_M0FP36vectie14moondesk_2dweb6bridge7present(a) && !_M0FP36vectie14moondesk_2dweb6bridge7present(b) : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(a) || _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(b) ? _M0FP36vectie14moondesk_2dweb6bridge6number(a) === _M0FP36vectie14moondesk_2dweb6bridge6number(b) : _M0FP36vectie14moondesk_2dweb6bridge5equal(a, b);
}
function _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(callback, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge6invoke(callback, args));
}
function _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS952(_state) {
  if (_state.$tag === 0) {
    const _State_0 = _state;
    const _cont_param = _State_0._0;
    return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok(_cont_param));
  } else {
    const _$42$try$47$186 = _state;
    const _try_err = _$42$try$47$186._0;
    switch (_try_err.$tag) {
      case 3: {
        return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE3Err(_try_err);
      }
      case 1: {
        const _Error_ = _try_err;
        const _cause = _Error_._0;
        return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(_cause));
      }
      case 4: {
        const _Invalid = _try_err;
        const _cause$2 = _Invalid._0;
        return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(_cause$2));
      }
      default: {
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$2 = _M0FP15Error10to__string(_try_err);
        return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$2])));
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge14attempt__async(action, _cont, _err_cont) {
  let _err;
  _L: {
    const _bind$3 = action((_cont_param) => {
      let _err$2;
      _L$2: {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS952(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(_cont_param));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$3 = _bind$4;
          _err$2 = _err$3._0;
          break _L$2;
        }
        if (_bind$5 === undefined) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err$2);
    }, (_cont_param) => {
      let _err$2;
      _L$2: {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS952(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(_cont_param));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$3 = _bind$4;
          _err$2 = _err$3._0;
          break _L$2;
        }
        if (_bind$5 === undefined) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err$2);
    });
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      const _err$2 = _bind$3;
      _err = _err$2._0;
      break _L;
    }
    if (_bind$4 === undefined) {
      return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(undefined);
    } else {
      const _Some = _bind$4;
      const _payload = _Some;
      return _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS952(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(_payload));
    }
  }
  return _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS952(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(_err));
}
function _M0FP36vectie14moondesk_2dweb6bridge7resolve(item, _cont, _err_cont) {
  return _M0FP36vectie14moondesk_2dweb6bridge4wait(() => item, _cont, _err_cont);
}
function _M0FP36vectie14moondesk_2dweb6bridge13checked__call(target, key, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge4call(target, key, args));
}
function _M0FP36vectie14moondesk_2dweb6bridge19checked__method__if(target, key, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge10method__if(target, key, args));
}
function _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(target, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge9construct(target, args));
}
function _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS990(_state) {
  const _State_0 = _state;
  const v_status = _State_0._6;
  const v_navigate = _State_0._5;
  const v_entries = _State_0._4;
  const v_directory = _State_0._3;
  const v_action = _State_0._2;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  if (_cont_param.$tag === 1) {
    const _Ok = _cont_param;
    const _x = _Ok._0;
    if (_x.$tag === 1) {
      const _Some = _x;
      const _result = _Some._0;
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
    }
  } else {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "t");
    const _p$2 = "Could not load this folder.";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_p$2]);
    let _tmp$3;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$3 = _ok._0;
    } else {
      return _bind$3;
    }
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_status, "textContent", _tmp$3);
    const _tmp$4 = v_action.val;
    const _p$3 = "Retry";
    const _p$4 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_navigate, [v_directory]);
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$4, [_p$3, _p$4]);
    let _tmp$5;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$5 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_entries, "replaceChildren", [v_status, _tmp$5]);
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS991(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_navigate = _State_0._12;
      const v_entries = _State_0._11;
      const v_location = _State_0._10;
      const v_initial = _State_0._9;
      const v_choose = _State_0._8;
      const v_directory = _State_0._7;
      const v_panel = _State_0._6;
      const v_table_path = _State_0._5;
      const v_action = _State_0._4;
      const v_literal = _State_0._3;
      const v_el = _State_0._2;
      const bindings = _State_0._1;
      const _cont_param = _State_0._0;
      const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_entries, "parentNode"), v_panel);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      const _p$3 = (v_file) => {
        const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_file, "readable"), false);
        return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$4, () => {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_file, "kind");
          const _p$5 = "Directory";
          const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$5);
          return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$6, () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_table_path.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_file, "path")]));
        });
      };
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "filter", [_p$3]);
      let v_items;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        v_items = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_entries, "replaceChildren", []);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_items);
      const _bind$6 = _bind$5.len;
      const _bind$7 = _bind$5.buf;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind$6) {
          const item_2919 = _bind$7[_];
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_2919, "kind");
          const _p$4 = "Directory";
          const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$4);
          const v_folder = _p$5;
          const _tmp$5 = v_action.val;
          const _p$6 = "";
          const _p$7 = () => _M0FP36vectie14moondesk_2dweb6bridge5truth(v_folder) ? _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_navigate, [_M0FP36vectie14moondesk_2dweb6bridge3get(item_2919, "path")]) : _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_choose, [_M0FP36vectie14moondesk_2dweb6bridge3get(item_2919, "path")]);
          const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$5, [_p$6, _p$7]);
          let v_row;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            v_row = _ok._0;
          } else {
            return _bind$8;
          }
          const _p$8 = "version-file";
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_row, "className", _p$8);
          const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "iconMarkup");
          let _tmp$7;
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_folder)) {
            const _p$9 = "folder";
            _tmp$7 = _p$9;
          } else {
            const _p$9 = "files";
            _tmp$7 = _p$9;
          }
          const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$6, [_tmp$7]);
          let _tmp$8;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$8 = _ok._0;
          } else {
            return _bind$9;
          }
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_row, "innerHTML", _tmp$8);
          const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_2919, "path");
          const _p$9 = "/";
          const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "split", [_p$9]);
          let _tmp$10;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$10 = _ok._0;
          } else {
            return _bind$10;
          }
          const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "pop", []);
          let v_name;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            v_name = _ok._0;
          } else {
            return _bind$11;
          }
          const _p$10 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_directory);
          const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge9and__thenHRPC15error5Error(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$10, () => v_folder), () => {
            const _p$11 = "raw";
            const _p$12 = "wiki";
            const _p$13 = "inbox";
            return _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$11, _p$12, _p$13]), "includes", [v_name]);
          });
          let v_section;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            v_section = _ok._0;
          } else {
            return _bind$12;
          }
          let _tmp$11;
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_section)) {
            const _tmp$12 = v_el.val;
            const _p$11 = "span";
            const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$12, [_p$11, _M0FP36vectie14moondesk_2dweb6bridge3get(item_2919, "display_name")]);
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$11 = _ok._0;
            } else {
              return _bind$13;
            }
          } else {
            const _tmp$12 = v_literal.val;
            const _p$11 = "span";
            const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$12, [_p$11, v_name]);
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$11 = _ok._0;
            } else {
              return _bind$13;
            }
          }
          const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_row, "append", [_tmp$11]);
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _ok._0;
          } else {
            return _bind$13;
          }
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_row, "title", _M0FP36vectie14moondesk_2dweb6bridge3get(item_2919, "path"));
          const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "dataset");
          const _p$11 = "title";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$12, "i18nPreserve", _p$11);
          const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_entries, "append", [v_row]);
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _ok._0;
          } else {
            return _bind$14;
          }
          _tmp$3 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_items, "length"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$4)) {
        const _tmp$4 = v_el.val;
        const _p$5 = "span";
        const _p$6 = "No CSV or TSV files in this folder.";
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$4, [_p$5, _p$6]);
        let _tmp$5;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$5 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_entries, "append", [_tmp$5]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
      }
      const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_initial);
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge9and__thenHRPC15error5Error(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$5, () => {
        const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_panel, "hidden"));
        return _p$6;
      }), () => {
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "activeElement");
        const _p$6 = "input,textarea";
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge19checked__method__if(_tmp$4, "closest", [_p$6]);
        let _tmp$5;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$5 = _ok._0;
        } else {
          return _bind$9;
        }
        const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$5);
        return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$7);
      });
      let _tmp$4;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$4 = _ok._0;
      } else {
        return _bind$8;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$4)) {
        const _p$6 = "button";
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_entries, "querySelector", [_p$6]);
        let _tmp$5;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$5 = _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_tmp$5, () => {
          const _p$7 = "button";
          return _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_location, "querySelector", [_p$7]);
        });
        let _tmp$6;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$6 = _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge19checked__method__if(_tmp$6, "focus", []);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
      }
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._14;
      const _cont = _State_1._13;
      const v_navigate = _State_1._12;
      const v_entries = _State_1._11;
      const v_location = _State_1._10;
      const v_initial = _State_1._9;
      const v_choose = _State_1._8;
      const v_directory = _State_1._7;
      const v_panel = _State_1._6;
      const v_table_path = _State_1._5;
      const v_action = _State_1._4;
      const v_literal = _State_1._3;
      const v_el = _State_1._2;
      const bindings = _State_1._1;
      const _cont_param = _State_1._0;
      const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "ok"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Error"), []);
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$3);
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
      }
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "json", []);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS991(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS4478State__0(_cont_param$2, bindings, v_el, v_literal, v_action, v_table_path, v_panel, v_directory, v_choose, v_initial, v_location, v_entries, v_navigate));
          let _bind$6;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _bind$6 = _ok._0;
          } else {
            const _err$2 = _bind$5;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$6 === undefined) {
            return;
          } else {
            const _Some = _bind$6;
            const _payload = _Some;
            _cont(_payload);
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$4;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$4 = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$5 = _tmp$4;
      if (_tmp$5.$tag === 1) {
        const _Some = _tmp$5;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS4478State__0(_payload, bindings, v_el, v_literal, v_action, v_table_path, v_panel, v_directory, v_choose, v_initial, v_location, v_entries, v_navigate);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS992(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "ok"));
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
    let _tmp$3;
    const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "status"), 409);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$3)) {
      const _p$4 = "Document or source changed. Reload before saving.";
      _tmp$3 = _p$4;
    } else {
      const _p$4 = "Text unavailable. Choose a saved UTF-8 file up to 512 KiB.";
      _tmp$3 = _p$4;
    }
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$3]);
    let _tmp$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$4 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$4);
    let _tmp$5;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$5 = _ok._0;
    } else {
      return _bind$4;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
  }
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "json", []);
  let _tmp$2;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$2 = _ok._0;
  } else {
    return _bind$3;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
}
function _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS993(_state) {
  const _State_0 = _state;
  const v_version = _State_0._3;
  const v_file = _State_0._2;
  const v_export_copy = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "version"), "id"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_version, "id"));
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
    const _p$3 = "Working copy unavailable";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_p$3]);
    let _tmp$3;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$3 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$3);
    let _tmp$4;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$4 = _ok._0;
    } else {
      return _bind$4;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
  }
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_export_copy.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_file, "path"), _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "content")]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS994(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_response = _State_0._1;
      const _cont_param = _State_0._0;
      const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_response, "ok"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$2, () => {
        const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "id"));
        return _p$3;
      }))) {
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        let _tmp$4;
        const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_response, "status"), 409);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$3)) {
          const _p$4 = "Review the existing rule in Preferences.";
          _tmp$4 = _p$4;
        } else {
          const _p$4 = "Preference could not be saved";
          _tmp$4 = _p$4;
        }
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_tmp$4]);
        let _tmp$5;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$5 = _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$5);
        let _tmp$6;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$6 = _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$6));
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_cont_param));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._2;
      const _cont = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "json", []);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS994(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS5438State__0(_cont_param$2, _cont_param));
          let _tmp$4;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$4 = _ok._0;
          } else {
            const _err$2 = _bind$5;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$5 = _tmp$4;
          if (_tmp$5.$tag === 1) {
            const _Some = _tmp$5;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$4;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$4 = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$5 = _tmp$4;
      if (_tmp$5.$tag === 1) {
        const _Some = _tmp$5;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS5438State__0(_payload, _cont_param);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS995(_state) {
  const _State_0 = _state;
  const v_submit = _State_0._3;
  const v_status = _State_0._2;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  if (_cont_param.$tag === 1) {
    const _Ok = _cont_param;
    const _x = _Ok._0;
    if (_x.$tag === 1) {
      const _Some = _x;
      const _result = _Some._0;
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
    }
  } else {
    const _Err = _cont_param;
    const _failure = _Err._0;
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "t"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "message")]);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_status, "textContent", _tmp$2);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_submit, "disabled", false);
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS996(_state) {
  const _State_0 = _state;
  const v_undo = _State_0._3;
  const v_status = _State_0._2;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  if (_cont_param.$tag === 1) {
    const _Ok = _cont_param;
    const _x = _Ok._0;
    if (_x.$tag === 1) {
      const _Some = _x;
      const _result = _Some._0;
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
    }
  } else {
    const _Err = _cont_param;
    const _failure = _Err._0;
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "t"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "message")]);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_status, "textContent", _tmp$2);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_undo.val, "disabled", false);
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS997(_state) {
  const _State_0 = _state;
  const v_confirmation = _State_0._3;
  const v_options = _State_0._2;
  const v_el = _State_0._1;
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge19checked__method__if(v_options, "preferencesChanged", []);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$2 = v_el.val;
  const _p$2 = "p";
  const _p$3 = "Rule removed";
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_p$2, _p$3]);
  let _tmp$3;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$3 = _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_confirmation, "replaceChildren", [_tmp$3]);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS998(_state) {
  const _State_0 = _state;
  const v_undo = _State_0._9;
  const v_status = _State_0._8;
  const v_section = _State_0._7;
  const v_options = _State_0._6;
  const v_preference_change = _State_0._5;
  const v_action = _State_0._4;
  const v_literal = _State_0._3;
  const v_el = _State_0._2;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge19checked__method__if(v_options, "preferencesChanged", []);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$2 = v_el.val;
  const _p$2 = "div";
  const _p$3 = "";
  const _p$4 = "version-rule";
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_p$2, _p$3, _p$4]);
  let v_confirmation;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    v_confirmation = _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$3 = v_action.val;
  const _p$5 = "Undo";
  const _p$6 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_undo.val, "disabled", true);
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _tmp$4 = v_preference_change.val;
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_options, "workspace");
      const _p$7 = "forget";
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$4, [_tmp$5, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$7 }, { _0: "id", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "id") }, { _0: "expected_revision", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "revision") }], 3))]);
      let _tmp$6;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$6 = _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$6, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$8 = _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS997(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS5828State__0(_cont_param$2, v_el, v_options, v_confirmation));
          let _bind$9;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _bind$9 = _ok._0;
          } else {
            const _err$2 = _bind$8;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$9 === undefined) {
            return;
          } else {
            const _Some = _bind$9;
            const _payload = _Some;
            _cont$2(_payload);
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$7;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$7 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$8 = _tmp$7;
      if (_tmp$8.$tag === 1) {
        const _Some = _tmp$8;
        const _payload = _Some._0;
        return _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS997(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS5828State__0(_payload, v_el, v_options, v_confirmation));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param$2) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS996(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS5788State__0(_cont_param$2, bindings, v_status, v_undo));
        let _tmp$4;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$4 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$5 = _tmp$4;
        if (_tmp$5.$tag === 1) {
          const _Some = _tmp$5;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$6;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _bind$6 = _ok._0;
    } else {
      return _bind$5;
    }
    if (_bind$6 === undefined) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _Some = _bind$6;
      const _payload = _Some;
      return _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS996(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS5788State__0(_payload, bindings, v_status, v_undo));
    }
  });
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_p$5, _p$6]);
  let _tmp$4;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$4 = _ok._0;
  } else {
    return _bind$5;
  }
  v_undo.val = _tmp$4;
  const _tmp$5 = v_el.val;
  const _p$7 = "div";
  const _p$8 = "";
  const _p$9 = "version-bar";
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$5, [_p$7, _p$8, _p$9]);
  let v_controls;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    v_controls = _ok._0;
  } else {
    return _bind$6;
  }
  const _tmp$6 = v_el.val;
  const _p$10 = "strong";
  const _p$11 = "Saved for this MoonBook";
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$6, [_p$10, _p$11]);
  let _tmp$7;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _tmp$7 = _ok._0;
  } else {
    return _bind$7;
  }
  const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_controls, "append", [_tmp$7, v_undo.val]);
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _ok._0;
  } else {
    return _bind$8;
  }
  const _p$12 = "";
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_status, "textContent", _p$12);
  const _tmp$8 = v_literal.val;
  const _p$13 = "p";
  const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$8, [_p$13, _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "detail")]);
  let _tmp$9;
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _tmp$9 = _ok._0;
  } else {
    return _bind$9;
  }
  const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_confirmation, "append", [v_controls, _tmp$9, v_status]);
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _ok._0;
  } else {
    return _bind$10;
  }
  const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_section, "replaceWith", [v_confirmation]);
  if (_bind$11.$tag === 1) {
    const _ok = _bind$11;
    _ok._0;
  } else {
    return _bind$11;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS999(_state) {
  const _State_0 = _state;
  const v_request_id = _State_0._4;
  const v_lookup = _State_0._3;
  const v_result = _State_0._2;
  const v_el = _State_0._1;
  const _cont_param = _State_0._0;
  if (_cont_param.$tag === 1) {
    const _Ok = _cont_param;
    const _x = _Ok._0;
    if (_x.$tag === 1) {
      const _Some = _x;
      const _result = _Some._0;
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
    }
  } else {
    const _Err = _cont_param;
    const _failure = _Err._0;
    const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_request_id, v_lookup.val);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
      const _tmp$2 = v_el.val;
      const _p$3 = "p";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_p$3, _M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "message")]);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_result, "replaceChildren", [_tmp$3]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS1000(_state) {
  const _State_0 = _state;
  const v_source_path = _State_0._16;
  const v_request_id = _State_0._15;
  const v_lookup = _State_0._14;
  const v_result = _State_0._13;
  const v_linked = _State_0._12;
  const v_selected_number = _State_0._11;
  const v_text = _State_0._10;
  const v_save = _State_0._9;
  const v_source_rows = _State_0._8;
  const v_column_evidence = _State_0._7;
  const v_parse = _State_0._6;
  const v_select = _State_0._5;
  const v_action = _State_0._4;
  const v_literal = _State_0._3;
  const v_el = _State_0._2;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_request_id, v_lookup.val);
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
  }
  const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge4kind(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "content"));
  const _p$4 = "string";
  const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_p$3, _p$4);
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
    const _p$6 = "Source file unavailable. Check the path.";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_p$6]);
    let _tmp$3;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$3 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$3);
    let _tmp$4;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$4 = _ok._0;
    } else {
      return _bind$4;
    }
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
  }
  const v_csv = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
    v_csv.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_parse.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "content"), v_source_path]);
    v_csv.val;
    return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
  });
  if (_bind$3.$tag === 1) {
    const _Ok = _bind$3;
    const _x = _Ok._0;
    if (_x.$tag === 1) {
      const _Some = _x;
      const _result = _Some._0;
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
    }
  } else {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
    const _p$6 = "Check the table format, headers and size (up to 100 rows and 32 columns).";
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_p$6]);
    let _tmp$3;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$3 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$3);
    let _tmp$4;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$4 = _ok._0;
    } else {
      return _bind$5;
    }
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
  }
  const _tmp$2 = v_select.val;
  const _p$6 = "Column";
  const _p$7 = "";
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "t");
  const _p$8 = "Choose a column";
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_p$8]);
  let _tmp$4;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$4 = _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge4list([_p$7, _tmp$4])]);
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "headers");
  const _p$9 = (v_label, v_i) => _M0FP36vectie14moondesk_2dweb6bridge4list([v_i, v_label]);
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "map", [_p$9]);
  let _tmp$8;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$8 = _ok._0;
  } else {
    return _bind$5;
  }
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_p$6, _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_tmp$5, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "from", [_tmp$8])]))]);
  let v_column;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    v_column = _ok._0;
  } else {
    return _bind$6;
  }
  const _tmp$9 = v_select.val;
  const _p$10 = "Row or sum";
  const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "t");
  const _p$11 = "Sum of rows";
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$10, [_p$11]);
  let _tmp$11;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _tmp$11 = _ok._0;
  } else {
    return _bind$7;
  }
  const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge4list([0, _tmp$11])]);
  const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
  const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "rows");
  const _p$12 = (v_item) => {
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "number");
    const _p$13 = `#${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "number"))} · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "cells"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)))}`;
    return _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$15, _p$13]);
  };
  const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$14, "map", [_p$12]);
  let _tmp$15;
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _tmp$15 = _ok._0;
  } else {
    return _bind$8;
  }
  const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$9, [_p$10, _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_tmp$12, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "from", [_tmp$15])]))]);
  let v_row;
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    v_row = _ok._0;
  } else {
    return _bind$9;
  }
  const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "headers");
  const _p$13 = (_v__, v_i) => v_i;
  const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$16, "map", [_p$13]);
  let _tmp$17;
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _tmp$17 = _ok._0;
  } else {
    return _bind$10;
  }
  const _tmp$18 = _tmp$17;
  const _p$14 = (v_i) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_column_evidence.val, [v_csv.val, v_i, 0]);
  const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$18, "filter", [_p$14]);
  let v_numeric;
  if (_bind$11.$tag === 1) {
    const _ok = _bind$11;
    v_numeric = _ok._0;
  } else {
    return _bind$11;
  }
  const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_linked, "path"), v_source_path);
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$15)) {
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "headers"), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_linked, "column"))), _M0FP36vectie14moondesk_2dweb6bridge3get(v_linked, "header"));
    const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge9and__thenHRPC15error5Error(_p$16, () => {
      const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_linked, "row"));
      return _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_p$17, () => {
        const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "rows");
        const _p$18 = (v_item) => {
          const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "number"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_linked, "row"));
          return _p$19;
        };
        return _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$19, "some", [_p$18]);
      });
    });
    let _tmp$19;
    if (_bind$12.$tag === 1) {
      const _ok = _bind$12;
      _tmp$19 = _ok._0;
    } else {
      return _bind$12;
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$19)) {
      const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_linked, "column")]);
      let _tmp$20;
      if (_bind$13.$tag === 1) {
        const _ok = _bind$13;
        _tmp$20 = _ok._0;
      } else {
        return _bind$13;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_column, "value", _tmp$20);
      const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_linked, "row")]);
      let _tmp$21;
      if (_bind$14.$tag === 1) {
        const _ok = _bind$14;
        _tmp$21 = _ok._0;
      } else {
        return _bind$14;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_row, "value", _tmp$21);
    }
  } else {
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_numeric, "length"), 1);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$16)) {
      const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_numeric, _M0FP36vectie14moondesk_2dweb6bridge4text(0))]);
      let _tmp$19;
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        _tmp$19 = _ok._0;
      } else {
        return _bind$12;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_column, "value", _tmp$19);
    }
  }
  const _tmp$19 = v_el.val;
  const _p$16 = "div";
  const _p$17 = "";
  const _p$18 = "version-bar";
  const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$19, [_p$16, _p$17, _p$18]);
  let v_columns;
  if (_bind$12.$tag === 1) {
    const _ok = _bind$12;
    v_columns = _ok._0;
  } else {
    return _bind$12;
  }
  const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_columns, "append", [v_column, v_row]);
  if (_bind$13.$tag === 1) {
    const _ok = _bind$13;
    _ok._0;
  } else {
    return _bind$13;
  }
  const _tmp$20 = v_el.val;
  const _p$19 = "div";
  const _p$20 = "";
  const _p$21 = "version-changes";
  const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$20, [_p$19, _p$20, _p$21]);
  let v_changes;
  if (_bind$14.$tag === 1) {
    const _ok = _bind$14;
    v_changes = _ok._0;
  } else {
    return _bind$14;
  }
  const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_result, "replaceChildren", [v_columns, v_changes]);
  if (_bind$15.$tag === 1) {
    const _ok = _bind$15;
    _ok._0;
  } else {
    return _bind$15;
  }
  const _p$22 = () => {
    let v_index;
    const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_column, "value");
    const _p$23 = "";
    const _p$24 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$21, _p$23);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$24)) {
      const _p$25 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
      v_index = _p$25;
    } else {
      v_index = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_column, "value")]);
    }
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_changes, "replaceChildren", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_source_rows.val, [v_csv.val, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "column", _1: v_index }, { _0: "row", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "value")]) }], 2))])]);
    const _p$25 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index, 0, "<");
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$25)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const v_evidence = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_column_evidence.val, [v_csv.val, v_index, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "value")])]);
    const _p$26 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_evidence);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$26)) {
      const _tmp$22 = v_el.val;
      const _p$27 = "p";
      const _p$28 = "Choose a numeric cell or a complete numeric column.";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_changes, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$22, [_p$27, _p$28])]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _tmp$22 = v_el.val;
    const _p$27 = "textarea";
    const v_proposal = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$22, [_p$27]);
    const _p$28 = "aria-label";
    const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "t");
    const _p$29 = "Revised passage";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_proposal, "setAttribute", [_p$28, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$23, [_p$29])]);
    const _p$30 = (v_value) => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_proposal, "value", _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_selected_number, "before"), v_value), _M0FP36vectie14moondesk_2dweb6bridge3get(v_selected_number, "after")));
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_replace = _p$30;
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_replace, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_evidence, "value")]);
    const _tmp$24 = v_el.val;
    const _p$31 = "div";
    const _p$32 = "";
    const _p$33 = "version-bar";
    const v_buttons = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$24, [_p$31, _p$32, _p$33]);
    const _tmp$25 = v_action.val;
    const _p$34 = "Use source value";
    const _p$35 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_replace, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_evidence, "value")]);
    const v_replace_number = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$25, [_p$34, _p$35]);
    const _tmp$26 = v_action.val;
    const _p$36 = "Keep both values";
    const _p$37 = () => {
      const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_selected_number, "value");
      const _p$38 = " (";
      const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$27, _p$38), _M0FP36vectie14moondesk_2dweb6bridge3get(v_evidence, "header"));
      const _p$39 = " ";
      const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$28, _p$39), _M0FP36vectie14moondesk_2dweb6bridge3get(v_evidence, "value"));
      const _p$40 = ")";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_replace, [_M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$29, _p$40)]);
    };
    const v_keep_both = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$26, [_p$36, _p$37]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_buttons, "append", [v_replace_number, v_keep_both]);
    const _tmp$27 = v_action.val;
    const _p$38 = "Save revision";
    const _p$39 = () => {
      const _p$40 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_proposal, "value"), "trim", []));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$40)) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _p$41 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_selected_number, "at")) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_selected_number, "before"), "length"));
      const v_start = _p$41;
      const v_next = _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "slice", [0, v_start]), _M0FP36vectie14moondesk_2dweb6bridge3get(v_proposal, "value")), _M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "slice", [_M0FP36vectie14moondesk_2dweb6bridge3add(v_start, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_selected_number, "line"), "length"))]));
      let v_offset;
      const _p$42 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_proposal, "value"), _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_selected_number, "before"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_evidence, "value")), _M0FP36vectie14moondesk_2dweb6bridge3get(v_selected_number, "after")));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$42)) {
        v_offset = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_selected_number, "before"), "length");
      } else {
        v_offset = _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _tmp$28 = v_save.val;
      const object_20853 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_20853, v_evidence]);
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_20853, "path", v_source_path);
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_20853, "digest", _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "digest"));
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_20853, "passage", _M0FP36vectie14moondesk_2dweb6bridge3get(v_proposal, "value"));
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_20853, "original", _M0FP36vectie14moondesk_2dweb6bridge3get(v_selected_number, "line"));
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_20853, "offset", v_offset);
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$28, [v_next, object_20853]);
    };
    const v_confirm = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$27, [_p$38, _p$39]);
    const _p$40 = "primary-button";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_confirm, "className", _p$40);
    const _p$41 = () => {
      const _p$42 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_proposal, "value"), "trim", []));
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_confirm, "disabled", _p$42);
      const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "t");
      let _tmp$29;
      const _p$43 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_proposal, "value"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_selected_number, "line"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$43)) {
        const _p$44 = "Save source";
        _tmp$29 = _p$44;
      } else {
        const _p$44 = "Save revision";
        _tmp$29 = _p$44;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_confirm, "textContent", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$28, [_tmp$29]));
      const _p$44 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_proposal, "value"), _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_selected_number, "before"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_evidence, "value")), _M0FP36vectie14moondesk_2dweb6bridge3get(v_selected_number, "after")));
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_replace_number, "hidden", _p$44);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_proposal, "oninput", _p$41);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_proposal, "oninput", []);
    const _p$42 = "click";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_replace_number, "addEventListener", [_p$42, _M0FP36vectie14moondesk_2dweb6bridge3get(v_proposal, "oninput")]);
    const _p$43 = "click";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_keep_both, "addEventListener", [_p$43, _M0FP36vectie14moondesk_2dweb6bridge3get(v_proposal, "oninput")]);
    const _p$44 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_selected_number, "value"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_evidence, "value"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$44)) {
      const _tmp$28 = v_el.val;
      const _p$45 = "strong";
      const _p$46 = "Values match";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_changes, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$28, [_p$45, _p$46]), v_confirm]);
    } else {
      const _tmp$28 = v_literal.val;
      const _p$45 = "strong";
      const _p$46 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_selected_number, "value"))} → ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_evidence, "value"))}`;
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_buttons, "prepend", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$28, [_p$45, _p$46])]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_changes, "append", [v_buttons, v_proposal, v_confirm]);
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_preview = _p$22;
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_column, "onchange", _M0FP36vectie14moondesk_2dweb6bridge3put(v_row, "onchange", v_preview));
  const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_preview, []);
  if (_bind$16.$tag === 1) {
    const _ok = _bind$16;
    _ok._0;
  } else {
    return _bind$16;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS1001(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7258State__0(undefined);
        continue _L;
      }
      case 2: {
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7258State__0(undefined);
        continue _L;
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont = _State_3._34;
        const _cont = _State_3._33;
        const v_checked_source = _State_3._32;
        const v_record = _State_3._31;
        const v_focus = _State_3._30;
        const v_numbers = _State_3._29;
        const v_text = _State_3._28;
        const v_id = _State_3._27;
        const v_inspect = _State_3._26;
        const v_browse = _State_3._25;
        const v_proof = _State_3._24;
        const v_records = _State_3._23;
        const v_run = _State_3._22;
        const v_save = _State_3._21;
        const v_body = _State_3._20;
        const v_status = _State_3._19;
        const v_workspace = _State_3._18;
        const v_options = _State_3._17;
        const v_host = _State_3._16;
        const v_render_versions = _State_3._15;
        const v_revision_rule = _State_3._14;
        const v_request = _State_3._13;
        const v_source_rows = _State_3._12;
        const v_compare_lines = _State_3._11;
        const v_column_evidence = _State_3._10;
        const v_browse_tables = _State_3._9;
        const v_receipt_for_number = _State_3._8;
        const v_parse = _State_3._7;
        const v_table_path = _State_3._6;
        const v_select = _State_3._5;
        const v_action = _State_3._4;
        const v_literal = _State_3._3;
        const v_el = _State_3._2;
        const bindings = _State_3._1;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(v_options, "version"), () => {
          const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_id);
          return _p$2;
        }))) {
          const _tmp$3 = v_status.val;
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "t");
          const _p$2 = "The saved revision is unavailable.";
          const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$4, [_p$2]);
          let _tmp$5;
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _tmp$5 = _ok._0;
          } else {
            return _bind$3;
          }
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "textContent", _tmp$5);
        }
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_id, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_proof.val, "original")), () => {
          const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_proof.val, "original"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_proof.val, "passage"));
          return _p$2;
        }))) {
          const _tmp$3 = v_body.val;
          const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_compare_lines.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_proof.val, "original"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_proof.val, "passage")]);
          let _tmp$4;
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _tmp$4 = _ok._0;
          } else {
            return _bind$3;
          }
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "append", [_tmp$4]);
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
        }
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge9and__thenHRPC15error5Error(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_record, () => _M0FP36vectie14moondesk_2dweb6bridge11alternative(v_id, () => {
          const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_options, "version"));
          return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$2, () => {
            const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_run);
            return _p$3;
          }), () => {
            const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_options, "number"));
            return _p$3;
          });
        })), () => {
          const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_proof.val, "original"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_proof.val, "passage"));
          return _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_p$2, () => {
            const _p$3 = (v_v) => {
              const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_v, "digest"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "digest"));
              return _p$4;
            };
            return _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_records, "some", [_p$3]);
          });
        });
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$3)) {
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_revision_rule.val, [v_body.val, v_options, v_record]);
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
        }
        const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_numbers, "length"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
          const _tmp$4 = v_body.val;
          const _tmp$5 = v_literal.val;
          const _p$3 = "pre";
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$5, [_p$3, v_text]);
          let _tmp$6;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$6 = _ok._0;
          } else {
            return _bind$4;
          }
          const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "append", [_tmp$6]);
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _ok._0;
          } else {
            return _bind$5;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
        }
        const _tmp$4 = v_select.val;
        const _p$3 = "Number to check";
        const _p$4 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "at"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "label")]);
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_numbers, "map", [_p$4]);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$4, [_p$3, _tmp$5]);
        let v_target;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          v_target = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(v_focus, () => {
          const _p$5 = (v_n) => {
            const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "line"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_proof.val, "passage"));
            return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$6, () => {
              const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "value"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_proof.val, "value"));
              return _p$7;
            }), () => {
              const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge12loose__equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_proof.val, "offset"), _M0FP36vectie14moondesk_2dweb6bridge11null__value);
              return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$7, () => {
                const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_proof.val, "offset"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "before"), "length"));
                return _p$8;
              });
            });
          };
          return _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_numbers, "find", [_p$5]);
        });
        let _tmp$6;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$6 = _ok._0;
        } else {
          return _bind$6;
        }
        const v_selected_number = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_tmp$6, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_numbers, _M0FP36vectie14moondesk_2dweb6bridge4text(0)));
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_target, "value", _M0FP36vectie14moondesk_2dweb6bridge3get(v_selected_number, "at"));
        const _p$5 = () => {
          const _p$6 = (v_n) => {
            const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "at"), _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "value")]));
            return _p$7;
          };
          const v_next = _M0FP36vectie14moondesk_2dweb6bridge4call(v_numbers, "find", [_p$6]);
          const _tmp$7 = v_render_versions.val;
          const object_16264 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_16264, v_options]);
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_16264, "at", _M0FP36vectie14moondesk_2dweb6bridge3get(v_next, "at"));
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_16264, "number", _M0FP36vectie14moondesk_2dweb6bridge3get(v_next, "value"));
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_16264, "context", _M0FP36vectie14moondesk_2dweb6bridge3get(v_next, "line"));
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_16264, "offset", _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_next, "before"), "length"));
          const _p$7 = "";
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_16264, "version", _p$7);
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_16264, "focusTarget", true);
          return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [v_host, object_16264]);
        };
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_target, "onchange", _p$5);
        const _tmp$7 = v_el.val;
        const _p$6 = "input";
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$7, [_p$6]);
        let v_source_input;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          v_source_input = _ok._0;
        } else {
          return _bind$7;
        }
        const _p$7 = "aria-label";
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "t");
        const _p$8 = "Source table";
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$8, [_p$8]);
        let _tmp$9;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$9 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_source_input, "setAttribute", [_p$7, _tmp$9]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "t");
        const _p$9 = "CSV or TSV path in this MoonBook";
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$10, [_p$9]);
        let _tmp$11;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$11 = _ok._0;
        } else {
          return _bind$10;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_source_input, "placeholder", _tmp$11);
        const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
        const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6global("Set");
        const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_proof.val, "path")]);
        const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_options, "sources"), () => _M0FP36vectie14moondesk_2dweb6bridge4list([]))]);
        const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
        const _p$10 = (v_v) => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_v, "proof"), "path");
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_records, "map", [_p$10]);
        let _tmp$17;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$17 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_tmp$14, _tmp$15, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "from", [_tmp$17])]));
        const _p$11 = (v_p) => _M0FP36vectie14moondesk_2dweb6bridge9and__then(v_p, () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_table_path.val, [v_p]));
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$18, "filter", [_p$11]);
        let _tmp$19;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$19 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$13, [_tmp$19]);
        let _tmp$20;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$20 = _ok._0;
        } else {
          return _bind$13;
        }
        const v_recent = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "from", [_tmp$20])]));
        const _tmp$21 = v_el.val;
        const _p$12 = "datalist";
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$21, [_p$12]);
        let v_list;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          v_list = _ok._0;
        } else {
          return _bind$14;
        }
        const _p$13 = "work-source-files";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_list, "id", _p$13);
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_recent);
        const _bind$16 = _bind$15.len;
        const _bind$17 = _bind$15.buf;
        let _tmp$22 = 0;
        while (true) {
          const _ = _tmp$22;
          if (_ < _bind$16) {
            const item_16756 = _bind$17[_];
            const _tmp$23 = v_el.val;
            const _p$14 = "option";
            const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$23, [_p$14]);
            let v_option;
            if (_bind$18.$tag === 1) {
              const _ok = _bind$18;
              v_option = _ok._0;
            } else {
              return _bind$18;
            }
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_option, "value", item_16756);
            const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_list, "append", [v_option]);
            if (_bind$19.$tag === 1) {
              const _ok = _bind$19;
              _ok._0;
            } else {
              return _bind$19;
            }
            _tmp$22 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$14 = "list";
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_source_input, "setAttribute", [_p$14, _M0FP36vectie14moondesk_2dweb6bridge3get(v_list, "id")]);
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_receipt_for_number.val, [v_records, v_selected_number, v_text]);
        let _tmp$23;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$23 = _ok._0;
        } else {
          return _bind$19;
        }
        const v_linked = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$23, "proof");
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_source_input, "value", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_linked, "path"), () => {
          const _p$15 = "";
          return _p$15;
        }));
        const _tmp$24 = v_el.val;
        const _p$15 = "div";
        const _p$16 = "";
        const _p$17 = "version-bar";
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$24, [_p$15, _p$16, _p$17]);
        let v_source_bar;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          v_source_bar = _ok._0;
        } else {
          return _bind$20;
        }
        const _tmp$25 = v_el.val;
        const _p$18 = "div";
        const _p$19 = "";
        const _p$20 = "version-source";
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$25, [_p$18, _p$19, _p$20]);
        let v_result;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          v_result = _ok._0;
        } else {
          return _bind$21;
        }
        const _tmp$26 = v_el.val;
        const _p$21 = "div";
        const _p$22 = "";
        const _p$23 = "version-browser";
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$26, [_p$21, _p$22, _p$23]);
        let v_browser;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          v_browser = _ok._0;
        } else {
          return _bind$22;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_browser, "hidden", true);
        const _tmp$27 = v_action.val;
        const _p$24 = "Check source";
        const _p$25 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_inspect.val, []);
        const _p$26 = "search";
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$27, [_p$24, _p$25, _p$26]);
        let v_check;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          v_check = _ok._0;
        } else {
          return _bind$23;
        }
        const _p$27 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_input, "value"));
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_check, "hidden", _p$27);
        const v_lookup = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
        const _p$28 = (v_open, arg_1) => {
          const v_initial = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => false);
          const _p$29 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_open);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_browser, "hidden", _p$29);
          const _tmp$28 = v_browse.val;
          const _p$30 = "aria-expanded";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$28, "setAttribute", [_p$30, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [v_open])]);
          const _p$31 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_open);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$31)) {
            return _M0FP36vectie14moondesk_2dweb6bridge7missing;
          }
          const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_source_input, "value");
          const _p$32 = "/";
          const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$29, "split", [_p$32]);
          const _p$33 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
          const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$30, "slice", [0, _p$33]);
          const _p$34 = "/";
          const v_parent = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$31, "join", [_p$34]);
          const _tmp$32 = v_browse_tables.val;
          const _tmp$33 = v_workspace.val;
          const _p$35 = (v_source_path) => {
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_source_input, "value", v_source_path);
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_check, "hidden", false);
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_browse.val, "focus", []);
            return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_inspect.val, []);
          };
          return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$32, [v_browser, _tmp$33, v_parent, _p$35, v_initial]);
        };
        const v_toggle_browser = _p$28;
        const _tmp$28 = v_action.val;
        const _p$29 = "Browse tables";
        const _p$30 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_toggle_browser, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_browser, "hidden")]);
        const _p$31 = "folder";
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$28, [_p$29, _p$30, _p$31]);
        let _tmp$29;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$29 = _ok._0;
        } else {
          return _bind$24;
        }
        v_browse.val = _tmp$29;
        const _p$32 = (v_initial_source) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
          const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_toggle_browser, [false]);
          if (_bind$25.$tag === 1) {
            const _ok = _bind$25;
            _ok._0;
          } else {
            return _bind$25;
          }
          v_lookup.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_lookup.val, 1);
          const v_request_id = v_lookup.val;
          const _tmp$30 = v_el.val;
          const _p$33 = "p";
          const _p$34 = "Loading…";
          const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$30, [_p$33, _p$34]);
          let _tmp$31;
          if (_bind$26.$tag === 1) {
            const _ok = _bind$26;
            _tmp$31 = _ok._0;
          } else {
            return _bind$26;
          }
          const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_result, "replaceChildren", [_tmp$31]);
          if (_bind$27.$tag === 1) {
            const _ok = _bind$27;
            _ok._0;
          } else {
            return _bind$27;
          }
          const v_source_path = _M0FP36vectie14moondesk_2dweb6bridge3get(v_source_input, "value");
          const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$3, _err_cont$3) => {
            const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_table_path.val, [v_source_path]);
            let _tmp$32;
            if (_bind$29.$tag === 1) {
              const _ok = _bind$29;
              _tmp$32 = _ok._0;
            } else {
              return _bind$29;
            }
            const _p$35 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$32);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$35)) {
              const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
              const _p$36 = "Choose a CSV or TSV source.";
              const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$33, [_p$36]);
              let _tmp$34;
              if (_bind$30.$tag === 1) {
                const _ok = _bind$30;
                _tmp$34 = _ok._0;
              } else {
                return _bind$30;
              }
              const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$34);
              let _tmp$35;
              if (_bind$31.$tag === 1) {
                const _ok = _bind$31;
                _tmp$35 = _ok._0;
              } else {
                return _bind$31;
              }
              return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$35));
            }
            if (_M0FP36vectie14moondesk_2dweb6bridge7present(v_initial_source)) {
              return _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS1000(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7508State__0(v_initial_source, bindings, v_el, v_literal, v_action, v_select, v_parse, v_column_evidence, v_source_rows, v_save, v_text, v_selected_number, v_linked, v_result, v_lookup, v_request_id, v_source_path));
            } else {
              const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_request.val, [v_workspace.val, v_source_path]);
              let _tmp$33;
              if (_bind$30.$tag === 1) {
                const _ok = _bind$30;
                _tmp$33 = _ok._0;
              } else {
                return _bind$30;
              }
              const _tmp$34 = _tmp$33;
              const _p$36 = () => _M0FP36vectie14moondesk_2dweb6bridge11null__value;
              const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$34, "catch", [_p$36]);
              let _tmp$35;
              if (_bind$31.$tag === 1) {
                const _ok = _bind$31;
                _tmp$35 = _ok._0;
              } else {
                return _bind$31;
              }
              const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$35, (_cont_param) => {
                let _err;
                _L$2: {
                  const _bind$33 = _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS1000(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7508State__0(_cont_param, bindings, v_el, v_literal, v_action, v_select, v_parse, v_column_evidence, v_source_rows, v_save, v_text, v_selected_number, v_linked, v_result, v_lookup, v_request_id, v_source_path));
                  let _bind$34;
                  if (_bind$33.$tag === 1) {
                    const _ok = _bind$33;
                    _bind$34 = _ok._0;
                  } else {
                    const _err$2 = _bind$33;
                    _err = _err$2._0;
                    break _L$2;
                  }
                  if (_bind$34 === undefined) {
                    return;
                  } else {
                    const _Some = _bind$34;
                    const _payload = _Some;
                    _cont$3(_payload);
                    return;
                  }
                }
                _err_cont$3(_err);
              }, _err_cont$3);
              let _tmp$36;
              if (_bind$32.$tag === 1) {
                const _ok = _bind$32;
                _tmp$36 = _ok._0;
              } else {
                return _bind$32;
              }
              const _tmp$37 = _tmp$36;
              if (_tmp$37.$tag === 1) {
                const _Some = _tmp$37;
                const _payload = _Some._0;
                return _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS1000(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7508State__0(_payload, bindings, v_el, v_literal, v_action, v_select, v_parse, v_column_evidence, v_source_rows, v_save, v_text, v_selected_number, v_linked, v_result, v_lookup, v_request_id, v_source_path));
              } else {
                return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
              }
            }
          }, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$29 = _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS999(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7468State__0(_cont_param, v_el, v_result, v_lookup, v_request_id));
              let _tmp$32;
              if (_bind$29.$tag === 1) {
                const _ok = _bind$29;
                _tmp$32 = _ok._0;
              } else {
                const _err$2 = _bind$29;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$33 = _tmp$32;
              if (_tmp$33.$tag === 1) {
                const _Some = _tmp$33;
                const _payload = _Some._0;
                _cont$2(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$2(_err);
          }, _err_cont$2);
          let _bind$29;
          if (_bind$28.$tag === 1) {
            const _ok = _bind$28;
            _bind$29 = _ok._0;
          } else {
            return _bind$28;
          }
          if (_bind$29 === undefined) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          } else {
            const _Some = _bind$29;
            const _payload = _Some;
            return _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS999(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7468State__0(_payload, v_el, v_result, v_lookup, v_request_id));
          }
        });
        v_inspect.val = _p$32;
        const _p$33 = () => {
          v_lookup.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_lookup.val, 1);
          v_lookup.val;
          const _p$34 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_input, "value"));
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_check, "hidden", _p$34);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_result, "replaceChildren", []);
          const _p$35 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_input, "value"));
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_toggle_browser, [_p$35, true]);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_source_input, "oninput", _p$33);
        const _p$34 = (v_event) => {
          const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
          const _p$35 = "Enter";
          const _p$36 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$30, _p$35);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$36)) {
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_inspect.val, []);
          }
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_source_input, "onkeydown", _p$34);
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_source_bar, "append", [v_source_input, v_list, v_browse.val, v_check]);
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _ok._0;
        } else {
          return _bind$25;
        }
        const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_body.val, "append", [v_target, v_source_bar, v_browser, v_result]);
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _ok._0;
        } else {
          return _bind$26;
        }
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_options, "focusTarget"))) {
          const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_target, "focus", []);
          if (_bind$27.$tag === 1) {
            const _ok = _bind$27;
            _ok._0;
          } else {
            return _bind$27;
          }
        }
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_input, "value"))) {
          const _tmp$30 = v_inspect.val;
          let _tmp$31;
          const _p$35 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_linked, v_proof.val);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$35)) {
            _tmp$31 = v_checked_source.val;
          } else {
            _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge7missing;
          }
          const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$30, [_tmp$31]);
          let _tmp$32;
          if (_bind$27.$tag === 1) {
            const _ok = _bind$27;
            _tmp$32 = _ok._0;
          } else {
            return _bind$27;
          }
          const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$32, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$29 = _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS1001(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7258State__1(_cont_param));
              let _tmp$33;
              if (_bind$29.$tag === 1) {
                const _ok = _bind$29;
                _tmp$33 = _ok._0;
              } else {
                const _err$2 = _bind$29;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$34 = _tmp$33;
              if (_tmp$34.$tag === 1) {
                const _Some = _tmp$34;
                const _payload = _Some._0;
                _cont(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _tmp$33;
          if (_bind$28.$tag === 1) {
            const _ok = _bind$28;
            _tmp$33 = _ok._0;
          } else {
            return _bind$28;
          }
          const _tmp$34 = _tmp$33;
          if (_tmp$34.$tag === 1) {
            const _Some = _tmp$34;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7258State__1(_payload);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_toggle_browser, [true, true]);
          let _tmp$30;
          if (_bind$27.$tag === 1) {
            const _ok = _bind$27;
            _tmp$30 = _ok._0;
          } else {
            return _bind$27;
          }
          const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$30, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$29 = _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS1001(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7258State__2(_cont_param));
              let _tmp$31;
              if (_bind$29.$tag === 1) {
                const _ok = _bind$29;
                _tmp$31 = _ok._0;
              } else {
                const _err$2 = _bind$29;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$32 = _tmp$31;
              if (_tmp$32.$tag === 1) {
                const _Some = _tmp$32;
                const _payload = _Some._0;
                _cont(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _tmp$31;
          if (_bind$28.$tag === 1) {
            const _ok = _bind$28;
            _tmp$31 = _ok._0;
          } else {
            return _bind$28;
          }
          const _tmp$32 = _tmp$31;
          if (_tmp$32.$tag === 1) {
            const _Some = _tmp$32;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7258State__2(_payload);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$2 = _State_4._38;
        const _cont$2 = _State_4._37;
        const v_checked_source$2 = _State_4._36;
        const v_record$2 = _State_4._35;
        const v_focus$2 = _State_4._34;
        const v_numbers$2 = _State_4._33;
        const v_text$2 = _State_4._32;
        const v_id$2 = _State_4._31;
        const v_seq = _State_4._30;
        const v_inspect$2 = _State_4._29;
        const v_browse$2 = _State_4._28;
        const v_proof$2 = _State_4._27;
        const v_records$2 = _State_4._26;
        const v_run$2 = _State_4._25;
        const v_save$2 = _State_4._24;
        const v_generation = _State_4._23;
        const v_body$2 = _State_4._22;
        const v_status$2 = _State_4._21;
        const v_workspace$2 = _State_4._20;
        const v_options$2 = _State_4._19;
        const v_host$2 = _State_4._18;
        const v_render_versions$2 = _State_4._17;
        const v_revision_rule$2 = _State_4._16;
        const v_request$2 = _State_4._15;
        const v_source_rows$2 = _State_4._14;
        const v_compare_lines$2 = _State_4._13;
        const v_compare_proof = _State_4._12;
        const v_column_evidence$2 = _State_4._11;
        const v_browse_tables$2 = _State_4._10;
        const v_receipt_for_number$2 = _State_4._9;
        const v_parse$2 = _State_4._8;
        const v_table_path$2 = _State_4._7;
        const v_stamp = _State_4._6;
        const v_select$2 = _State_4._5;
        const v_action$2 = _State_4._4;
        const v_literal$2 = _State_4._3;
        const v_el$2 = _State_4._2;
        const bindings$2 = _State_4._1;
        const _cont_param = _State_4._0;
        const v_saved = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "0");
        const v_source = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "1");
        const _p$35 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_seq, v_generation.val);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$35)) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
        }
        v_checked_source$2.val = v_source;
        v_checked_source$2.val;
        const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_compare_proof.val, [v_proof$2.val, v_source]);
        let v_state;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          v_state = _ok._0;
        } else {
          return _bind$27;
        }
        const _tmp$30 = v_el$2.val;
        const _p$36 = "details";
        const _p$37 = "";
        const _p$38 = "version-evidence";
        const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$30, [_p$36, _p$37, _p$38]);
        let v_evidence;
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          v_evidence = _ok._0;
        } else {
          return _bind$28;
        }
        const _p$39 = "same";
        const _p$40 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_state, _p$39);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_evidence, "open", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$40, () => {
          const _p$41 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_options$2, "number"));
          const _p$42 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$41);
          return _p$42;
        }));
        const _tmp$31 = v_el$2.val;
        const _p$41 = "summary";
        let _tmp$32;
        const _p$42 = "same";
        const _p$43 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_state, _p$42);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$43)) {
          const _p$44 = "Source rows unchanged";
          _tmp$32 = _p$44;
        } else {
          const _p$44 = "changed";
          const _p$45 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_state, _p$44);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$45)) {
            const _p$46 = "Source changed · review this passage";
            _tmp$32 = _p$46;
          } else {
            const _p$46 = "Source unavailable · not checked";
            _tmp$32 = _p$46;
          }
        }
        const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$31, [_p$41, _tmp$32]);
        let _tmp$33;
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _tmp$33 = _ok._0;
        } else {
          return _bind$29;
        }
        const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_evidence, "append", [_tmp$33]);
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _ok._0;
        } else {
          return _bind$30;
        }
        const _tmp$34 = v_literal$2.val;
        const _p$44 = "p";
        const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$34, [_p$44, _M0FP36vectie14moondesk_2dweb6bridge3get(v_proof$2.val, "passage")]);
        let _tmp$35;
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _tmp$35 = _ok._0;
        } else {
          return _bind$31;
        }
        const _tmp$36 = _tmp$35;
        const _tmp$37 = v_literal$2.val;
        const _p$45 = "small";
        const _tmp$38 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_proof$2.val, "path"));
        const _tmp$39 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_proof$2.val, "header"));
        const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_stamp.val, [v_record$2]);
        let _tmp$40;
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _tmp$40 = _ok._0;
        } else {
          return _bind$32;
        }
        const _p$46 = `${_tmp$38} · ${_tmp$39} · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$40)}`;
        const _bind$33 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$37, [_p$45, _p$46]);
        let _tmp$41;
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          _tmp$41 = _ok._0;
        } else {
          return _bind$33;
        }
        const _bind$34 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_evidence, "append", [_tmp$36, _tmp$41]);
        if (_bind$34.$tag === 1) {
          const _ok = _bind$34;
          _ok._0;
        } else {
          return _bind$34;
        }
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_saved, "source_content"))) {
          const _bind$35 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_parse$2.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_saved, "source_content"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_proof$2.val, "path")]);
          let v_csv;
          if (_bind$35.$tag === 1) {
            const _ok = _bind$35;
            v_csv = _ok._0;
          } else {
            return _bind$35;
          }
          const _bind$36 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_source_rows$2.val, [v_csv, v_proof$2.val]);
          let _tmp$42;
          if (_bind$36.$tag === 1) {
            const _ok = _bind$36;
            _tmp$42 = _ok._0;
          } else {
            return _bind$36;
          }
          const _bind$37 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_evidence, "append", [_tmp$42]);
          if (_bind$37.$tag === 1) {
            const _ok = _bind$37;
            _ok._0;
          } else {
            return _bind$37;
          }
          const _p$47 = "changed";
          const _p$48 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_state, _p$47);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$48)) {
            const _bind$38 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_parse$2.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "content"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_proof$2.val, "path")]);
            let v_next;
            if (_bind$38.$tag === 1) {
              const _ok = _bind$38;
              v_next = _ok._0;
            } else {
              return _bind$38;
            }
            const _bind$39 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_column_evidence$2.val, [v_next, _M0FP36vectie14moondesk_2dweb6bridge3get(v_proof$2.val, "column"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_proof$2.val, "row")]);
            let v_updated;
            if (_bind$39.$tag === 1) {
              const _ok = _bind$39;
              v_updated = _ok._0;
            } else {
              return _bind$39;
            }
            const _p$49 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_updated, "header"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_proof$2.val, "header"));
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$49)) {
              const _tmp$43 = v_literal$2.val;
              const _p$50 = "strong";
              const _p$51 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_proof$2.val, "value"))} → ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_updated, "value"))}`;
              const _bind$40 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$43, [_p$50, _p$51]);
              let _tmp$44;
              if (_bind$40.$tag === 1) {
                const _ok = _bind$40;
                _tmp$44 = _ok._0;
              } else {
                return _bind$40;
              }
              const _bind$41 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_evidence, "append", [_tmp$44]);
              if (_bind$41.$tag === 1) {
                const _ok = _bind$41;
                _ok._0;
              } else {
                return _bind$41;
              }
            }
          }
        } else {
          const _tmp$42 = v_el$2.val;
          const _p$47 = "p";
          const _p$48 = "Source unavailable · not checked";
          const _bind$35 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$42, [_p$47, _p$48]);
          let _tmp$43;
          if (_bind$35.$tag === 1) {
            const _ok = _bind$35;
            _tmp$43 = _ok._0;
          } else {
            return _bind$35;
          }
          const _bind$36 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_evidence, "append", [_tmp$43]);
          if (_bind$36.$tag === 1) {
            const _ok = _bind$36;
            _ok._0;
          } else {
            return _bind$36;
          }
        }
        const _bind$35 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_body$2.val, "append", [v_evidence]);
        if (_bind$35.$tag === 1) {
          const _ok = _bind$35;
          _ok._0;
        } else {
          return _bind$35;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7258State__3(undefined, bindings$2, v_el$2, v_literal$2, v_action$2, v_select$2, v_table_path$2, v_parse$2, v_receipt_for_number$2, v_browse_tables$2, v_column_evidence$2, v_compare_lines$2, v_source_rows$2, v_request$2, v_revision_rule$2, v_render_versions$2, v_host$2, v_options$2, v_workspace$2, v_status$2, v_body$2, v_save$2, v_run$2, v_records$2, v_proof$2, v_browse$2, v_inspect$2, v_id$2, v_text$2, v_numbers$2, v_focus$2, v_record$2, v_checked_source$2, _cont$2, _err_cont$2);
        continue _L;
      }
      default: {
        const _State_5 = _state$2;
        const _err_cont$3 = _State_5._42;
        const _cont$3 = _State_5._41;
        const v_selected = _State_5._40;
        const v_id$3 = _State_5._39;
        const v_seq$2 = _State_5._38;
        const v_inspect$3 = _State_5._37;
        const v_browse$3 = _State_5._36;
        const v_proof$3 = _State_5._35;
        const v_matched = _State_5._34;
        const v_has_copy = _State_5._33;
        const v_records$3 = _State_5._32;
        const v_run$3 = _State_5._31;
        const v_save$3 = _State_5._30;
        const v_generation$2 = _State_5._29;
        const v_data = _State_5._28;
        const v_error = _State_5._27;
        const v_body$3 = _State_5._26;
        const v_bar = _State_5._25;
        const v_status$3 = _State_5._24;
        const v_path = _State_5._23;
        const v_workspace$3 = _State_5._22;
        const v_options$3 = _State_5._21;
        const v_host$3 = _State_5._20;
        const v_render_versions$3 = _State_5._19;
        const v_revision_rule$3 = _State_5._18;
        const v_request$3 = _State_5._17;
        const v_source_rows$3 = _State_5._16;
        const v_export_copy = _State_5._15;
        const v_compare_lines$3 = _State_5._14;
        const v_compare_proof$2 = _State_5._13;
        const v_column_evidence$3 = _State_5._12;
        const v_occurrences = _State_5._11;
        const v_browse_tables$3 = _State_5._10;
        const v_receipt_for_number$3 = _State_5._9;
        const v_parse$3 = _State_5._8;
        const v_table_path$3 = _State_5._7;
        const v_stamp$2 = _State_5._6;
        const v_select$3 = _State_5._5;
        const v_action$3 = _State_5._4;
        const v_literal$3 = _State_5._3;
        const v_el$3 = _State_5._2;
        const bindings$3 = _State_5._1;
        const _cont_param$2 = _State_5._0;
        if (_cont_param$2.$tag === 1) {
          const _Ok = _cont_param$2;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          }
        } else {
          const _Err = _cont_param$2;
          const _failure = _Err._0;
          const _p$47 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_seq$2, v_generation$2.val);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$47)) {
            const _bind$36 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_error.val, [_failure]);
            if (_bind$36.$tag === 1) {
              const _ok = _bind$36;
              _ok._0;
            } else {
              return _bind$36;
            }
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
        }
        const _p$47 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_seq$2, v_generation$2.val);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$47)) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
        }
        const v_text$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_selected.val, "content");
        const _tmp$42 = v_status$3.val;
        let _tmp$43;
        const _p$48 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_has_copy);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$48)) {
          const _tmp$44 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "t");
          const _p$49 = "Working copy unavailable";
          const _bind$36 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$44, [_p$49]);
          if (_bind$36.$tag === 1) {
            const _ok = _bind$36;
            _tmp$43 = _ok._0;
          } else {
            return _bind$36;
          }
        } else {
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_run$3, () => {
            const _p$49 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_matched);
            return _p$49;
          }), () => {
            const _p$49 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_id$3);
            return _p$49;
          }))) {
            const _tmp$44 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "t");
            const _p$49 = "No retained copy for this run. Showing the current file.";
            const _bind$36 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$44, [_p$49]);
            if (_bind$36.$tag === 1) {
              const _ok = _bind$36;
              _tmp$43 = _ok._0;
            } else {
              return _bind$36;
            }
          } else {
            const _p$49 = "";
            _tmp$43 = _p$49;
          }
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$42, "textContent", _tmp$43);
        const _tmp$44 = v_bar.val;
        const _tmp$45 = v_action$3.val;
        const _p$49 = "Export selected version";
        const _p$50 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_export_copy.val, [v_path.val, v_text$3]);
        const _p$51 = "download";
        const _bind$36 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$45, [_p$49, _p$50, _p$51]);
        let _tmp$46;
        if (_bind$36.$tag === 1) {
          const _ok = _bind$36;
          _tmp$46 = _ok._0;
        } else {
          return _bind$36;
        }
        const _bind$37 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$44, "append", [_tmp$46]);
        if (_bind$37.$tag === 1) {
          const _ok = _bind$37;
          _ok._0;
        } else {
          return _bind$37;
        }
        const _p$52 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_id$3);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$52)) {
          const _tmp$47 = v_bar.val;
          const _tmp$48 = v_action$3.val;
          const _p$53 = "Keep this version";
          const _p$54 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_save$3.val, [v_text$3]);
          const _p$55 = "save";
          const _bind$38 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$48, [_p$53, _p$54, _p$55]);
          let _tmp$49;
          if (_bind$38.$tag === 1) {
            const _ok = _bind$38;
            _tmp$49 = _ok._0;
          } else {
            return _bind$38;
          }
          const _bind$39 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$47, "append", [_tmp$49]);
          if (_bind$39.$tag === 1) {
            const _ok = _bind$39;
            _ok._0;
          } else {
            return _bind$39;
          }
        }
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_id$3, () => v_has_copy))) {
          const _tmp$47 = v_el$3.val;
          const _p$53 = "details";
          const _bind$38 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$47, [_p$53]);
          let v_compare;
          if (_bind$38.$tag === 1) {
            const _ok = _bind$38;
            v_compare = _ok._0;
          } else {
            return _bind$38;
          }
          const _tmp$48 = v_el$3.val;
          const _p$54 = "summary";
          const _p$55 = "Compare with working copy";
          const _bind$39 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$48, [_p$54, _p$55]);
          let _tmp$49;
          if (_bind$39.$tag === 1) {
            const _ok = _bind$39;
            _tmp$49 = _ok._0;
          } else {
            return _bind$39;
          }
          const _tmp$50 = _tmp$49;
          const _bind$40 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_compare_lines$3.val, [v_text$3, _M0FP36vectie14moondesk_2dweb6bridge3get(v_data.val, "content")]);
          let _tmp$51;
          if (_bind$40.$tag === 1) {
            const _ok = _bind$40;
            _tmp$51 = _ok._0;
          } else {
            return _bind$40;
          }
          const _bind$41 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_compare, "append", [_tmp$50, _tmp$51]);
          if (_bind$41.$tag === 1) {
            const _ok = _bind$41;
            _ok._0;
          } else {
            return _bind$41;
          }
          const _bind$42 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_body$3.val, "append", [v_compare]);
          if (_bind$42.$tag === 1) {
            const _ok = _bind$42;
            _ok._0;
          } else {
            return _bind$42;
          }
        }
        const _p$53 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_id$3);
        const _bind$38 = _M0FP36vectie14moondesk_2dweb6bridge9and__thenHRPC15error5Error(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$53, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_options$3, "editable")), () => {
          const _tmp$47 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$54 = "^(wiki|inbox)\\/.*\\.(md|markdown)$";
          const _p$55 = "i";
          return _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$47, [_p$54, _p$55]), "test", [v_path.val]);
        });
        let v_can_check;
        if (_bind$38.$tag === 1) {
          const _ok = _bind$38;
          v_can_check = _ok._0;
        } else {
          return _bind$38;
        }
        let v_numbers$3;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_can_check)) {
          const _bind$39 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_occurrences.val, [v_text$3, v_options$3]);
          if (_bind$39.$tag === 1) {
            const _ok = _bind$39;
            v_numbers$3 = _ok._0;
          } else {
            return _bind$39;
          }
        } else {
          v_numbers$3 = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
        }
        const _p$54 = (v_n) => {
          const _p$55 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "at"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_options$3, "at"));
          return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$55, () => {
            const _p$56 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "value"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_options$3, "number"));
            return _p$56;
          });
        };
        const _bind$39 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_numbers$3, "find", [_p$54]);
        let _tmp$47;
        if (_bind$39.$tag === 1) {
          const _ok = _bind$39;
          _tmp$47 = _ok._0;
        } else {
          return _bind$39;
        }
        const _bind$40 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_tmp$47, () => {
          const _p$55 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "exact"), () => {
            const _p$56 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "value"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_options$3, "number"));
            return _p$56;
          });
          return _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_numbers$3, "find", [_p$55]);
        });
        let _tmp$48;
        if (_bind$40.$tag === 1) {
          const _ok = _bind$40;
          _tmp$48 = _ok._0;
        } else {
          return _bind$40;
        }
        const _bind$41 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_tmp$48, () => {
          const _p$55 = (v_n) => {
            const _p$56 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "value"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_options$3, "number"));
            return _p$56;
          };
          return _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_numbers$3, "find", [_p$55]);
        });
        let v_focus$3;
        if (_bind$41.$tag === 1) {
          const _ok = _bind$41;
          v_focus$3 = _ok._0;
        } else {
          return _bind$41;
        }
        let v_record$3;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_focus$3)) {
          const _bind$42 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_receipt_for_number$3.val, [v_records$3, v_focus$3, v_text$3]);
          if (_bind$42.$tag === 1) {
            const _ok = _bind$42;
            v_record$3 = _ok._0;
          } else {
            return _bind$42;
          }
        } else {
          const _bind$42 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_M0FP36vectie14moondesk_2dweb6bridge3get(v_selected.val, "version"), () => {
            const _p$55 = (v_v) => {
              const _p$56 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_v, "digest"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_data.val, "digest"));
              return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$56, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_v, "proof"));
            };
            return _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_records$3, "find", [_p$55]);
          });
          let _tmp$49;
          if (_bind$42.$tag === 1) {
            const _ok = _bind$42;
            _tmp$49 = _ok._0;
          } else {
            return _bind$42;
          }
          const _bind$43 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_tmp$49, () => {
            const _p$55 = (v_v) => {
              const _p$56 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_v, "digest"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_data.val, "digest"));
              return _p$56;
            };
            return _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_records$3, "find", [_p$55]);
          });
          if (_bind$43.$tag === 1) {
            const _ok = _bind$43;
            v_record$3 = _ok._0;
          } else {
            return _bind$43;
          }
        }
        v_proof$3.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_record$3, "proof");
        const v_checked_source$3 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_proof$3.val)) {
          const _tmp$49 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
          let _tmp$50;
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_id$3)) {
            _tmp$50 = v_selected.val;
          } else {
            const _bind$42 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_request$3.val, [v_workspace$3.val, v_path.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_record$3, "id")]);
            let _tmp$51;
            if (_bind$42.$tag === 1) {
              const _ok = _bind$42;
              _tmp$51 = _ok._0;
            } else {
              return _bind$42;
            }
            const _tmp$52 = _tmp$51;
            const _p$55 = () => _M0FP36vectie14moondesk_2dweb6bridge11null__value;
            const _bind$43 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$52, "catch", [_p$55]);
            if (_bind$43.$tag === 1) {
              const _ok = _bind$43;
              _tmp$50 = _ok._0;
            } else {
              return _bind$43;
            }
          }
          const _tmp$51 = _tmp$50;
          const _bind$42 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_request$3.val, [v_workspace$3.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_proof$3.val, "path")]);
          let _tmp$52;
          if (_bind$42.$tag === 1) {
            const _ok = _bind$42;
            _tmp$52 = _ok._0;
          } else {
            return _bind$42;
          }
          const _tmp$53 = _tmp$52;
          const _p$55 = () => _M0FP36vectie14moondesk_2dweb6bridge11null__value;
          const _bind$43 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$53, "catch", [_p$55]);
          let _tmp$54;
          if (_bind$43.$tag === 1) {
            const _ok = _bind$43;
            _tmp$54 = _ok._0;
          } else {
            return _bind$43;
          }
          const _bind$44 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$49, "all", [_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$51, _tmp$54])]);
          let _tmp$55;
          if (_bind$44.$tag === 1) {
            const _ok = _bind$44;
            _tmp$55 = _ok._0;
          } else {
            return _bind$44;
          }
          const _bind$45 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$55, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$46 = _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS1001(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7258State__4(_cont_param$3, bindings$3, v_el$3, v_literal$3, v_action$3, v_select$3, v_stamp$2, v_table_path$3, v_parse$3, v_receipt_for_number$3, v_browse_tables$3, v_column_evidence$3, v_compare_proof$2, v_compare_lines$3, v_source_rows$3, v_request$3, v_revision_rule$3, v_render_versions$3, v_host$3, v_options$3, v_workspace$3, v_status$3, v_body$3, v_generation$2, v_save$3, v_run$3, v_records$3, v_proof$3, v_browse$3, v_inspect$3, v_seq$2, v_id$3, v_text$3, v_numbers$3, v_focus$3, v_record$3, v_checked_source$3, _cont$3, _err_cont$3));
              let _tmp$56;
              if (_bind$46.$tag === 1) {
                const _ok = _bind$46;
                _tmp$56 = _ok._0;
              } else {
                const _err$2 = _bind$46;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$57 = _tmp$56;
              if (_tmp$57.$tag === 1) {
                const _Some = _tmp$57;
                const _payload = _Some._0;
                _cont$3(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$3(_err);
          }, _err_cont$3);
          let _tmp$56;
          if (_bind$45.$tag === 1) {
            const _ok = _bind$45;
            _tmp$56 = _ok._0;
          } else {
            return _bind$45;
          }
          const _tmp$57 = _tmp$56;
          if (_tmp$57.$tag === 1) {
            const _Some = _tmp$57;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7258State__4(_payload, bindings$3, v_el$3, v_literal$3, v_action$3, v_select$3, v_stamp$2, v_table_path$3, v_parse$3, v_receipt_for_number$3, v_browse_tables$3, v_column_evidence$3, v_compare_proof$2, v_compare_lines$3, v_source_rows$3, v_request$3, v_revision_rule$3, v_render_versions$3, v_host$3, v_options$3, v_workspace$3, v_status$3, v_body$3, v_generation$2, v_save$3, v_run$3, v_records$3, v_proof$3, v_browse$3, v_inspect$3, v_seq$2, v_id$3, v_text$3, v_numbers$3, v_focus$3, v_record$3, v_checked_source$3, _cont$3, _err_cont$3);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7258State__3(undefined, bindings$3, v_el$3, v_literal$3, v_action$3, v_select$3, v_table_path$3, v_parse$3, v_receipt_for_number$3, v_browse_tables$3, v_column_evidence$3, v_compare_lines$3, v_source_rows$3, v_request$3, v_revision_rule$3, v_render_versions$3, v_host$3, v_options$3, v_workspace$3, v_status$3, v_body$3, v_save$3, v_run$3, v_records$3, v_proof$3, v_browse$3, v_inspect$3, v_id$3, v_text$3, v_numbers$3, v_focus$3, v_record$3, v_checked_source$3, _cont$3, _err_cont$3);
          continue _L;
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS1002(_state) {
  const _State_0 = _state;
  const v_selected = _State_0._1;
  const _cont_param = _State_0._0;
  v_selected.val = _cont_param;
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS1003(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._35;
      const _cont = _State_1._34;
      const v_run = _State_1._33;
      const v_save = _State_1._32;
      const v_busy = _State_1._31;
      const v_generation = _State_1._30;
      const v_picker = _State_1._29;
      const v_data = _State_1._28;
      const v_error = _State_1._27;
      const v_body = _State_1._26;
      const v_bar = _State_1._25;
      const v_status = _State_1._24;
      const v_path = _State_1._23;
      const v_workspace = _State_1._22;
      const v_options = _State_1._21;
      const v_host = _State_1._20;
      const v_render_versions = _State_1._19;
      const v_revision_rule = _State_1._18;
      const v_request = _State_1._17;
      const v_source_rows = _State_1._16;
      const v_export_copy = _State_1._15;
      const v_compare_lines = _State_1._14;
      const v_compare_proof = _State_1._13;
      const v_column_evidence = _State_1._12;
      const v_occurrences = _State_1._11;
      const v_browse_tables = _State_1._10;
      const v_receipt_for_number = _State_1._9;
      const v_parse = _State_1._8;
      const v_table_path = _State_1._7;
      const v_stamp = _State_1._6;
      const v_select = _State_1._5;
      const v_action = _State_1._4;
      const v_literal = _State_1._3;
      const v_el = _State_1._2;
      const bindings = _State_1._1;
      const _cont_param = _State_1._0;
      if (_cont_param.$tag === 1) {
        const _Ok = _cont_param;
        const _x = _Ok._0;
        if (_x.$tag === 1) {
          const _Some = _x;
          const _result = _Some._0;
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
        }
      } else {
        const _Err = _cont_param;
        const _failure = _Err._0;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_error.val, [_failure]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      const v_records = _M0FP36vectie14moondesk_2dweb6bridge3get(v_data.val, "versions");
      const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge4kind(_M0FP36vectie14moondesk_2dweb6bridge3get(v_data.val, "content"));
      const _p$3 = "string";
      const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_p$2, _p$3);
      const v_has_copy = _p$4;
      const _p$5 = (v_v) => {
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_v, "id");
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_stamp.val, [v_v]);
        const _p$6 = " · ";
        return _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$3, _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$4, _p$6), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_v, "digest"), "slice", [0, 6]))]);
      };
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_records, "map", [_p$5]);
      let v_choices;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        v_choices = _ok._0;
      } else {
        return _bind$3;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_has_copy)) {
        const _p$6 = "";
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "t");
        const _p$7 = "Working copy";
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_p$7]);
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_choices, "unshift", [_M0FP36vectie14moondesk_2dweb6bridge4list([_p$6, _tmp$4])]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
      }
      const _tmp$3 = v_select.val;
      const _p$6 = "Saved version";
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_p$6, v_choices]);
      let _tmp$4;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$4 = _ok._0;
      } else {
        return _bind$4;
      }
      v_picker.val = _tmp$4;
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge9and__thenHRPC15error5Error(v_run, () => {
        const _p$7 = (v_v) => {
          const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_v, "run_id"), v_run);
          return _p$8;
        };
        return _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_records, "find", [_p$7]);
      });
      let v_matched;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        v_matched = _ok._0;
      } else {
        return _bind$5;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_matched)) {
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_picker.val, "value", _M0FP36vectie14moondesk_2dweb6bridge3get(v_matched, "id"));
      }
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge9and__thenHRPC15error5Error(_M0FP36vectie14moondesk_2dweb6bridge3get(v_options, "version"), () => {
        const _p$7 = (v_v) => {
          const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_v, "id"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_options, "version"));
          return _p$8;
        };
        return _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_records, "some", [_p$7]);
      });
      let _tmp$5;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$5 = _ok._0;
      } else {
        return _bind$6;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$5)) {
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_picker.val, "value", _M0FP36vectie14moondesk_2dweb6bridge3get(v_options, "version"));
      }
      v_generation.val = 0;
      const _p$7 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
        const v_proof = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        const v_browse = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        const v_inspect = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        v_generation.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_generation.val, 1);
        const v_seq = v_generation.val;
        const v_id = _M0FP36vectie14moondesk_2dweb6bridge3get(v_picker.val, "value");
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_body.val, "replaceChildren", []);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_bar.val, "replaceChildren", [v_picker.val]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$6 = v_status.val;
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "t");
        const _p$8 = "Loading…";
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$7, [_p$8]);
        let _tmp$8;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$8 = _ok._0;
        } else {
          return _bind$9;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$6, "textContent", _tmp$8);
        const v_selected = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$3, _err_cont$3) => {
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_id)) {
            const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_request.val, [v_workspace.val, v_path.val, v_id]);
            let _tmp$9;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _tmp$9 = _ok._0;
            } else {
              return _bind$11;
            }
            const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$9, (_cont_param$2) => {
              let _err;
              _L: {
                const _bind$13 = _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS1002(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7298State__0(_cont_param$2, v_selected));
                let _bind$14;
                if (_bind$13.$tag === 1) {
                  const _ok = _bind$13;
                  _bind$14 = _ok._0;
                } else {
                  const _err$2 = _bind$13;
                  _err = _err$2._0;
                  break _L;
                }
                if (_bind$14 === undefined) {
                  return;
                } else {
                  const _Some = _bind$14;
                  const _payload = _Some;
                  _cont$3(_payload);
                  return;
                }
              }
              _err_cont$3(_err);
            }, _err_cont$3);
            let _tmp$10;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _tmp$10 = _ok._0;
            } else {
              return _bind$12;
            }
            const _tmp$11 = _tmp$10;
            if (_tmp$11.$tag === 1) {
              const _Some = _tmp$11;
              const _payload = _Some._0;
              return _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS1002(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7298State__0(_payload, v_selected));
            } else {
              return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
            }
          } else {
            return _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS1002(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7298State__0(v_data.val, v_selected));
          }
        }, (_cont_param$2) => {
          let _err;
          _L: {
            const _bind$11 = _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS1001(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7258State__5(_cont_param$2, bindings, v_el, v_literal, v_action, v_select, v_stamp, v_table_path, v_parse, v_receipt_for_number, v_browse_tables, v_occurrences, v_column_evidence, v_compare_proof, v_compare_lines, v_export_copy, v_source_rows, v_request, v_revision_rule, v_render_versions, v_host, v_options, v_workspace, v_path, v_status, v_bar, v_body, v_error, v_data, v_generation, v_save, v_run, v_records, v_has_copy, v_matched, v_proof, v_browse, v_inspect, v_seq, v_id, v_selected, _cont$2, _err_cont$2));
            let _tmp$9;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _tmp$9 = _ok._0;
            } else {
              const _err$2 = _bind$11;
              _err = _err$2._0;
              break _L;
            }
            const _tmp$10 = _tmp$9;
            if (_tmp$10.$tag === 1) {
              const _Some = _tmp$10;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _bind$11;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _bind$11 = _ok._0;
        } else {
          return _bind$10;
        }
        if (_bind$11 === undefined) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$11;
          const _payload = _Some;
          return _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS1001(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7258State__5(_payload, bindings, v_el, v_literal, v_action, v_select, v_stamp, v_table_path, v_parse, v_receipt_for_number, v_browse_tables, v_occurrences, v_column_evidence, v_compare_proof, v_compare_lines, v_export_copy, v_source_rows, v_request, v_revision_rule, v_render_versions, v_host, v_options, v_workspace, v_path, v_status, v_bar, v_body, v_error, v_data, v_generation, v_save, v_run, v_records, v_has_copy, v_matched, v_proof, v_browse, v_inspect, v_seq, v_id, v_selected, _cont$2, _err_cont$2));
        }
      });
      const v_draw = _p$7;
      v_busy.val = false;
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_picker.val, "onchange", v_draw);
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_draw, []);
      let _tmp$6;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$6 = _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$6, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$9 = _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS1003(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS6438State__0(_cont_param$2));
          let _tmp$7;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$7 = _ok._0;
          } else {
            const _err$2 = _bind$9;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$8 = _tmp$7;
          if (_tmp$8.$tag === 1) {
            const _Some = _tmp$8;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$7;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$7 = _ok._0;
      } else {
        return _bind$8;
      }
      const _tmp$8 = _tmp$7;
      if (_tmp$8.$tag === 1) {
        const _Some = _tmp$8;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS6438State__0(_payload);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS1004(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$379 = _state$2;
        const _defer = _$42$defer_try$47$379._1;
        const _err = _$42$defer_try$47$379._0;
        _defer();
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
      }
      default: {
        const _State_2 = _state$2;
        const _defer$2 = _State_2._2;
        const v_error = _State_2._1;
        const _cont_param = _State_2._0;
        let _defer_result;
        if (_cont_param.$tag === 1) {
          const _Ok = _cont_param;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            _defer$2();
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          }
        } else {
          const _Err = _cont_param;
          const _failure = _Err._0;
          let _err$2;
          _L$2: {
            _L$3: {
              const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_error.val, [_failure]);
              if (_bind$3.$tag === 1) {
                const _ok = _bind$3;
                _ok._0;
              } else {
                const _err$3 = _bind$3;
                _err$2 = _err$3._0;
                break _L$3;
              }
              break _L$2;
            }
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS64719_2adefer__try_2f379(_err$2, _defer$2);
            continue _L;
          }
        }
        _defer$2();
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS6478State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS1005(_state) {
  const _State_0 = _state;
  const v_proof = _State_0._19;
  const v_content = _State_0._18;
  const v_generation = _State_0._17;
  const v_picker = _State_0._16;
  const v_data = _State_0._15;
  const v_reload = _State_0._14;
  const v_body = _State_0._13;
  const v_bar = _State_0._12;
  const v_status = _State_0._11;
  const v_path = _State_0._10;
  const v_options = _State_0._9;
  const v_host = _State_0._8;
  const v_revision_rule = _State_0._7;
  const v_export_copy = _State_0._6;
  const v_compare_lines = _State_0._5;
  const v_stamp = _State_0._4;
  const v_action = _State_0._3;
  const v_literal = _State_0._2;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_host, "isConnected"));
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$2, () => {
    const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_status.val, "isConnected"));
    return _p$3;
  }))) {
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
  }
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge19checked__method__if(v_options, "refresh", []);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "retained"));
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$3)) {
    const _tmp$2 = v_status.val;
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "t");
    const _p$4 = "File saved. Version not retained.";
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_p$4]);
    let _tmp$4;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$4 = _ok._0;
    } else {
      return _bind$4;
    }
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "textContent", _tmp$4);
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
  }
  v_generation.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_generation.val, 1);
  v_generation.val;
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_picker.val, "disabled", true);
  const _tmp$2 = v_bar.val;
  const _tmp$3 = v_action.val;
  const _p$4 = "View versions";
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_p$4, v_reload.val]);
  let _tmp$4;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$4 = _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$5 = _tmp$4;
  const _tmp$6 = v_action.val;
  const _p$5 = "Export selected version";
  const _p$6 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_export_copy.val, [v_path.val, v_content]);
  const _p$7 = "download";
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$6, [_p$5, _p$6, _p$7]);
  let _tmp$7;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$7 = _ok._0;
  } else {
    return _bind$5;
  }
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "replaceChildren", [_tmp$5, _tmp$7]);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  const _tmp$8 = v_status.val;
  const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "t");
  const _p$8 = "Saved version";
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$9, [_p$8]);
  let _tmp$10;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _tmp$10 = _ok._0;
  } else {
    return _bind$7;
  }
  const _tmp$11 = _tmp$10;
  const _p$9 = " · ";
  const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$11, _p$9);
  const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_stamp.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "version")]);
  let _tmp$13;
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _tmp$13 = _ok._0;
  } else {
    return _bind$8;
  }
  _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$8, "textContent", _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$12, _tmp$13));
  const _tmp$14 = v_body.val;
  let _tmp$15;
  const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_data.val, "content"), v_content);
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$10)) {
    const _tmp$16 = v_literal.val;
    const _p$11 = "pre";
    const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$16, [_p$11, v_content]);
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      _tmp$15 = _ok._0;
    } else {
      return _bind$9;
    }
  } else {
    const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_compare_lines.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_data.val, "content"), v_content]);
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      _tmp$15 = _ok._0;
    } else {
      return _bind$9;
    }
  }
  const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$14, "replaceChildren", [_tmp$15]);
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _ok._0;
  } else {
    return _bind$9;
  }
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_proof, () => {
    const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_proof, "original"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_proof, "passage"));
    return _p$11;
  }))) {
    const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_revision_rule.val, [v_body.val, v_options, _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "version")]);
    if (_bind$10.$tag === 1) {
      const _ok = _bind$10;
      _ok._0;
    } else {
      return _bind$10;
    }
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS1006(_state) {
  const _State_0 = _state;
  const v_data = _State_0._1;
  const _cont_param = _State_0._0;
  v_data.val = _cont_param;
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initialize(bindings) {
  const v_el = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_literal = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_action = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_select = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_stamp = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_table_path = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_parse = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_receipt_for_number = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_browse_tables = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_occurrences = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_column_evidence = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_compare_proof = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_compare_lines = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_export_copy = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_source_rows = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_request = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_download_version = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_preference_change = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_revision_rule = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_render_versions = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = (v_records, v_number, v_text) => {
    const _p$3 = (arg_0) => {
      const v_proof = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "proof");
      const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_proof);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$4, () => {
        const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_proof, "passage"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_number, "line"));
        return _p$5;
      }), () => {
        const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_proof, "value"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_number, "value"));
        return _p$5;
      }))) {
        return false;
      }
      const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "indexOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_proof, "passage")]), _M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "lastIndexOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_proof, "passage")]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
        return false;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), "isInteger", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_proof, "offset")]))) {
        const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_proof, "offset"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_number, "before"), "length"));
        return _p$6;
      }
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_occurrences.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_number, "line")]);
      const _p$6 = (v_n) => {
        const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "value"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_proof, "value"));
        return _p$7;
      };
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "filter", [_p$6]), "length"), 1);
      return _p$7;
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(v_records, "find", [_p$3]);
  };
  v_receipt_for_number.val = _p$2;
  const _p$3 = (v_panel, v_workspace, v_directory, v_choose, arg_4) => {
    const v_initial = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_4, () => false);
    return _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
      const _tmp$2 = v_el.val;
      const _p$4 = "div";
      const _p$5 = "";
      const _p$6 = "version-bar";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_p$4, _p$5, _p$6]);
      let v_location;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        v_location = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$3 = v_el.val;
      const _p$7 = "div";
      const _p$8 = "";
      const _p$9 = "version-files";
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_p$7, _p$8, _p$9]);
      let v_entries;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        v_entries = _ok._0;
      } else {
        return _bind$4;
      }
      const _p$10 = (v_path) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_browse_tables.val, [v_panel, v_workspace, v_path, v_choose]);
      const v_navigate = _p$10;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_directory)) {
        const _tmp$4 = v_action.val;
        const _p$11 = "Up one folder";
        const _p$12 = () => {
          const _p$13 = "/";
          const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_directory, "split", [_p$13]);
          const _p$14 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
          const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "slice", [0, _p$14]);
          const _p$15 = "/";
          return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_navigate, [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "join", [_p$15])]);
        };
        const _p$13 = "chevron-left";
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$4, [_p$11, _p$12, _p$13]);
        let _tmp$5;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$5 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_location, "append", [_tmp$5]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$6 = v_literal.val;
        const _p$14 = "span";
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$6, [_p$14, v_directory]);
        let _tmp$7;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$7 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_location, "append", [_tmp$7]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
      } else {
        const _tmp$4 = v_el.val;
        const _p$11 = "span";
        const _p$12 = "Root folder";
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$4, [_p$11, _p$12]);
        let _tmp$5;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$5 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_location, "append", [_tmp$5]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
      }
      const _tmp$4 = v_el.val;
      const _p$11 = "span";
      const _p$12 = "Loading…";
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$4, [_p$11, _p$12]);
      let v_status;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        v_status = _ok._0;
      } else {
        return _bind$5;
      }
      const _p$13 = "role";
      const _p$14 = "status";
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_status, "setAttribute", [_p$13, _p$14]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_entries, "append", [v_status]);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_panel, "replaceChildren", [v_location, v_entries]);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _p$15 = "/api/workspaces/";
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("encodeURIComponent"), [v_workspace]);
      let _tmp$5;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$5 = _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$15, _tmp$5);
      const _p$16 = "/entries?";
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$6, _p$16);
      const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URLSearchParams"), [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "path", _1: v_directory }], 1))]);
      let _tmp$8;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$8 = _ok._0;
      } else {
        return _bind$10;
      }
      const v_url = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$7, _tmp$8);
      const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("fetch"), [v_url]);
        let _tmp$9;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$9 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$9, (_cont_param) => {
          let _err;
          _L: {
            const _bind$14 = _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS991(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS4478State__1(_cont_param, bindings, v_el, v_literal, v_action, v_table_path, v_panel, v_directory, v_choose, v_initial, v_location, v_entries, v_navigate, _cont$2, _err_cont$2));
            let _bind$15;
            if (_bind$14.$tag === 1) {
              const _ok = _bind$14;
              _bind$15 = _ok._0;
            } else {
              const _err$2 = _bind$14;
              _err = _err$2._0;
              break _L;
            }
            if (_bind$15 === undefined) {
              return;
            } else {
              const _Some = _bind$15;
              const _payload = _Some;
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$10;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$10 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$11 = _tmp$10;
        if (_tmp$11.$tag === 1) {
          const _Some = _tmp$11;
          const _payload = _Some._0;
          return _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS991(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS4478State__1(_payload, bindings, v_el, v_literal, v_action, v_table_path, v_panel, v_directory, v_choose, v_initial, v_location, v_entries, v_navigate, _cont$2, _err_cont$2));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$12 = _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS990(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS4438State__0(_cont_param, bindings, v_action, v_directory, v_entries, v_navigate, v_status));
          let _tmp$9;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _tmp$9 = _ok._0;
          } else {
            const _err$2 = _bind$12;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$10 = _tmp$9;
          if (_tmp$10.$tag === 1) {
            const _Some = _tmp$10;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _bind$12;
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _bind$12 = _ok._0;
      } else {
        return _bind$11;
      }
      if (_bind$12 === undefined) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      } else {
        const _Some = _bind$12;
        const _payload = _Some;
        return _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS990(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS4438State__0(_payload, bindings, v_action, v_directory, v_entries, v_navigate, v_status));
      }
    });
  };
  v_browse_tables.val = _p$3;
  const _p$4 = (v_text, arg_1) => {
    const v_focus = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    const v_found = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    let v_line_number = 1;
    let v_cursor = 0;
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$5 = "\\d+(?:\\.\\d+)?";
    const _p$6 = "g";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "matchAll", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$5, _p$6])]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$4) {
        const item_4164 = _bind$5[_];
        while (true) {
          const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_cursor, _M0FP36vectie14moondesk_2dweb6bridge3get(item_4164, "index"), "<");
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
            const prior = v_cursor;
            v_cursor = _M0FP36vectie14moondesk_2dweb6bridge3add(v_cursor, 1);
            v_cursor;
            const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_text, _M0FP36vectie14moondesk_2dweb6bridge4text(prior));
            const _p$8 = "\n";
            const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$8);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$9)) {
              v_line_number = _M0FP36vectie14moondesk_2dweb6bridge3add(v_line_number, 1);
              v_line_number;
            }
            continue;
          } else {
            break;
          }
        }
        const v_at = _M0FP36vectie14moondesk_2dweb6bridge3get(item_4164, "index");
        const _p$7 = "\n";
        const v_start = _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "lastIndexOf", [_p$7, v_at]), 1);
        const _p$8 = "\n";
        const v_end = _M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "indexOf", [_p$8, v_at]);
        let _tmp$4;
        const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_end, 0, "<");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$9)) {
          _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge7missing;
        } else {
          _tmp$4 = v_end;
        }
        const v_line = _M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "slice", [v_start, _tmp$4]);
        const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_at) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_start);
        const v_before = _M0FP36vectie14moondesk_2dweb6bridge4call(v_line, "slice", [0, _p$10]);
        const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_at) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_start);
        const v_after = _M0FP36vectie14moondesk_2dweb6bridge4call(v_line, "slice", [_M0FP36vectie14moondesk_2dweb6bridge3add(_p$11, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_4164, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "length"))]);
        const v_exact = _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(v_focus, "context"), () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_line, "includes", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_focus, "context")])), () => {
          const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge4call(v_line, "indexOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_focus, "context")]), _M0FP36vectie14moondesk_2dweb6bridge3get(v_focus, "offset"));
          const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_at) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_start);
          const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$5, _p$12);
          return _p$13;
        });
        const _tmp$5 = { _0: "at", _1: v_at };
        const _tmp$6 = { _0: "value", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(item_4164, _M0FP36vectie14moondesk_2dweb6bridge4text(0)) };
        const _tmp$7 = { _0: "before", _1: v_before };
        const _tmp$8 = { _0: "after", _1: v_after };
        const _tmp$9 = { _0: "line", _1: v_line };
        const _tmp$10 = { _0: "exact", _1: v_exact };
        const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge4text(v_line_number);
        const _p$12 = -_M0FP36vectie14moondesk_2dweb6bridge6number(20);
        const _p$13 = `${_tmp$11} · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(v_before, "slice", [_p$12]))}【${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_4164, _M0FP36vectie14moondesk_2dweb6bridge4text(0)))}】${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(v_after, "slice", [0, 20]))}`;
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_found, "push", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, { _0: "label", _1: _p$13 }], 7))]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return v_found;
  };
  v_occurrences.val = _p$4;
  const _p$5 = (v_table, v_column, v_row) => {
    const v_rows = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_cells = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_value = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_table, "rows");
    const _p$6 = (v_item) => {
      const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_row);
      return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$7, () => {
        const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "number"), v_row);
        return _p$8;
      });
    };
    v_rows.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "filter", [_p$6]);
    const _tmp$3 = v_rows.val;
    const _p$7 = (v_item) => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge8or__else(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "cells"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_column)), () => {
      const _p$8 = "";
      return _p$8;
    })]), "trim", []);
    v_cells.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "map", [_p$7]);
    const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_cells.val, "length"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$8, () => {
      const _tmp$4 = v_cells.val;
      const _p$9 = (v_value$2) => {
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$10 = "^[+-]?\\d+(\\.\\d+)?$";
        const _p$11 = "";
        const _p$12 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$10, _p$11]), "test", [v_value$2]));
        return _p$12;
      };
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "some", [_p$9]);
    }))) {
      return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    }
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
    const _tmp$6 = v_cells.val;
    const _p$9 = (v_value$2) => {
      const _p$10 = ".";
      return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_value$2, "split", [_p$10]), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "length"), () => 0);
    };
    const v_scale = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "max", _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "map", [_p$9])])]));
    const _tmp$7 = v_cells.val;
    const _p$10 = (v_sum, v_value$2) => {
      const _p$11 = ".";
      const group_5279 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_value$2, "split", [_p$11]);
      const v_integer = _M0FP36vectie14moondesk_2dweb6bridge3get(group_5279, "0");
      const v_decimal = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(_M0FP36vectie14moondesk_2dweb6bridge3get(group_5279, "1"), () => {
        const _p$12 = "";
        return _p$12;
      });
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("BigInt");
      const _p$12 = "0";
      return _M0FP36vectie14moondesk_2dweb6bridge5exact(v_sum, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_M0FP36vectie14moondesk_2dweb6bridge3add(v_integer, _M0FP36vectie14moondesk_2dweb6bridge4call(v_decimal, "padEnd", [v_scale, _p$12]))]), "+");
    };
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("BigInt");
    const _p$11 = "0";
    const v_total = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "reduce", [_p$10, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_p$11])]);
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("String");
    let _tmp$10;
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6global("BigInt");
    const _p$12 = "0";
    const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_total, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_p$12]), "<");
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$13)) {
      _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge5exact(0, v_total, "-");
    } else {
      _tmp$10 = v_total;
    }
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_tmp$10]);
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3add(v_scale, 1);
    const _p$14 = "0";
    const v_digits = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "padStart", [_tmp$13, _p$14]);
    let _tmp$14;
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6global("BigInt");
    const _p$15 = "0";
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_total, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$15, [_p$15]), "<");
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$16)) {
      const _p$17 = "-";
      _tmp$14 = _p$17;
    } else {
      const _p$17 = "";
      _tmp$14 = _p$17;
    }
    const _tmp$16 = _tmp$14;
    let _tmp$17;
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_scale)) {
      const _p$17 = -_M0FP36vectie14moondesk_2dweb6bridge6number(v_scale);
      const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_digits, "slice", [0, _p$17]);
      const _p$18 = ".";
      const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$18, _p$18);
      const _p$19 = -_M0FP36vectie14moondesk_2dweb6bridge6number(v_scale);
      _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$19, _M0FP36vectie14moondesk_2dweb6bridge4call(v_digits, "slice", [_p$19]));
    } else {
      _tmp$17 = v_digits;
    }
    v_value.val = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$16, _tmp$17);
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "value", _1: v_value.val }, { _0: "column", _1: v_column }, { _0: "header", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_table, "headers"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_column)) }, { _0: "row", _1: v_row }, { _0: "cells", _1: v_cells.val }], 5));
  };
  v_column_evidence.val = _p$5;
  const _p$6 = (v_proof, v_source) => {
    const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_source);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$7, () => {
      const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge4kind(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "content"));
      const _p$9 = "string";
      const _p$10 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_p$8, _p$9);
      return _p$10;
    }))) {
      const _p$8 = "missing";
      return _p$8;
    }
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
      const v_table = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_parse.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "content"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_proof, "path")]);
      const v_current = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_column_evidence.val, [v_table, _M0FP36vectie14moondesk_2dweb6bridge3get(v_proof, "column"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_proof, "row")]);
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_current);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$8, () => {
        const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_current, "header"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_proof, "header"));
        return _p$9;
      }))) {
        const _p$9 = "changed";
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$9);
      }
      let _tmp$2;
      const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_current, "cells")]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_proof, "cells")]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$9)) {
        const _p$10 = "same";
        _tmp$2 = _p$10;
      } else {
        const _p$10 = "changed";
        _tmp$2 = _p$10;
      }
      return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2);
    });
    if (_bind$3.$tag === 1) {
      const _Ok = _bind$3;
      const _x = _Ok._0;
      if (_x.$tag === 1) {
        const _Some = _x;
        const _result = _Some._0;
        return _result;
      }
    } else {
      const _p$8 = "missing";
      return _p$8;
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_compare_proof.val = _p$6;
  const _p$7 = (v_left, v_right) => {
    const _tmp$2 = v_el.val;
    const _p$8 = "div";
    const _p$9 = "";
    const _p$10 = "version-diff";
    const v_panel = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$8, _p$9, _p$10]);
    const _p$11 = "\n";
    const v_a = _M0FP36vectie14moondesk_2dweb6bridge4call(v_left, "split", [_p$11]);
    const _p$12 = "\n";
    const v_b = _M0FP36vectie14moondesk_2dweb6bridge4call(v_right, "split", [_p$12]);
    const v_start = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const v_end = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    while (true) {
      const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_start.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_a, "length"), "<");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$13, () => {
        const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_a, _M0FP36vectie14moondesk_2dweb6bridge4text(v_start.val)), _M0FP36vectie14moondesk_2dweb6bridge3get(v_b, _M0FP36vectie14moondesk_2dweb6bridge4text(v_start.val)));
        return _p$14;
      }))) {
        v_start.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_start.val, 1);
        v_start.val;
        continue;
      } else {
        break;
      }
    }
    while (true) {
      const _tmp$3 = v_end.val;
      const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "min", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_a, "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_b, "length")])) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_start.val);
      const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_tmp$3, _p$13, "<");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$14, () => {
        const _p$15 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge6number(_p$15) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_end.val);
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_a, "at", [_p$16]);
        const _p$17 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
        const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge6number(_p$17) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_end.val);
        const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge4call(v_b, "at", [_p$18]));
        return _p$19;
      }))) {
        v_end.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_end.val, 1);
        v_end.val;
        continue;
      } else {
        break;
      }
    }
    const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_start.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_a, "length"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$13, () => {
      const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_start.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_b, "length"));
      return _p$14;
    }))) {
      const _tmp$3 = v_el.val;
      const _p$14 = "p";
      const _p$15 = "Same content";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$14, _p$15]);
    }
    const _tmp$3 = v_literal.val;
    const _p$14 = "del";
    const _tmp$4 = v_start.val;
    const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_a, "length")) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_end.val);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_a, "slice", [_tmp$4, _p$15]);
    const _p$16 = "\n";
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$14, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "join", [_p$16])]);
    const _tmp$7 = v_literal.val;
    const _p$17 = "ins";
    const _tmp$8 = v_start.val;
    const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_b, "length")) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_end.val);
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_b, "slice", [_tmp$8, _p$18]);
    const _p$19 = "\n";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel, "append", [_tmp$6, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$17, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "join", [_p$19])])]);
    return v_panel;
  };
  v_compare_lines.val = _p$7;
  const _p$8 = (v_path, v_content) => {
    const _tmp$2 = v_el.val;
    const _p$9 = "a";
    const v_link = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$9]);
    const _p$10 = "/";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_link, "download", _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(v_path, "split", [_p$10]), "pop", []));
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("URL");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Blob");
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4list([v_content]);
    const _p$11 = "text/plain;charset=utf-8";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_link, "href", _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "createObjectURL", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_tmp$5, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "type", _1: _p$11 }], 1))])]));
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_link, "click", []);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("setTimeout");
    const _p$12 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), "revokeObjectURL", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_link, "href")]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$12, 30000]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_export_copy.val = _p$8;
  const _p$9 = (v_csv, v_evidence) => {
    const _tmp$2 = v_el.val;
    const _p$10 = "div";
    const _p$11 = "";
    const _p$12 = "version-rows";
    const v_wrapper = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$10, _p$11, _p$12]);
    const _tmp$3 = v_el.val;
    const _p$13 = "table";
    const v_table = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$13]);
    const _tmp$4 = v_el.val;
    const _p$14 = "tr";
    const v_heading = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$14]);
    const _tmp$5 = v_el.val;
    const _p$15 = "th";
    const _p$16 = "#";
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_p$15, _p$16])]);
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "headers");
    const _p$17 = (v_label) => {
      const _tmp$9 = v_literal.val;
      const _p$18 = "th";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$18, v_label]);
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_heading, "append", _M0FP36vectie14moondesk_2dweb6bridge6spread([_tmp$6, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "map", [_p$17])])]));
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_table, "append", [v_heading]);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "rows"));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$9 = 0;
    while (true) {
      const _ = _tmp$9;
      if (_ < _bind$4) {
        const item_7122 = _bind$5[_];
        _L: {
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(v_evidence, "row"), () => {
            const _p$18 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(item_7122, "number"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_evidence, "row"));
            return _p$18;
          }))) {
            break _L;
          }
          const _tmp$10 = v_el.val;
          const _p$18 = "tr";
          const v_tr = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_p$18]);
          const _tmp$11 = v_literal.val;
          const _p$19 = "td";
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_tr, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_p$19, _M0FP36vectie14moondesk_2dweb6bridge3get(item_7122, "number")])]);
          const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(item_7122, "cells"), "entries", []));
          const _bind$7 = _bind$6.len;
          const _bind$8 = _bind$6.buf;
          let _tmp$12 = 0;
          while (true) {
            const _$2 = _tmp$12;
            if (_$2 < _bind$7) {
              const item_7285 = _bind$8[_$2];
              const v_index = _M0FP36vectie14moondesk_2dweb6bridge3get(item_7285, "0");
              const v_cell = _M0FP36vectie14moondesk_2dweb6bridge3get(item_7285, "1");
              const _tmp$13 = v_literal.val;
              const _p$20 = "td";
              const v_td = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [_p$20, v_cell]);
              const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_index, _M0FP36vectie14moondesk_2dweb6bridge3get(v_evidence, "column"));
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$21)) {
                const _p$22 = "is-source";
                _M0FP36vectie14moondesk_2dweb6bridge3put(v_td, "className", _p$22);
              }
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_tr, "append", [v_td]);
              _tmp$12 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_table, "append", [v_tr]);
          break _L;
        }
        _tmp$9 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_wrapper, "append", [v_table]);
    return v_wrapper;
  };
  v_source_rows.val = _p$9;
  const _p$10 = (v_workspace, v_path, arg_2, v_update) => {
    const v_id = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_2, () => {
      const _p$11 = "";
      return _p$11;
    });
    return _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("encodeURIComponent"), [v_workspace]);
      let _tmp$2;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$2 = _ok._0;
      } else {
        return _bind$3;
      }
      const _p$11 = `/api/workspaces/${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$2)}/versions?`;
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URLSearchParams"), [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "path", _1: v_path }, { _0: "version", _1: v_id }], 2))]);
      let _tmp$3;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$3 = _ok._0;
      } else {
        return _bind$4;
      }
      const v_url = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$11, _tmp$3);
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("fetch");
      let _tmp$5;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_update)) {
        const _p$12 = "POST";
        const _tmp$6 = { _0: "method", _1: _p$12 };
        const _p$13 = "application/json";
        const _tmp$7 = { _0: "headers", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "Content-Type", _1: _p$13 }], 1)) };
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_update]);
        let _tmp$8;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$8 = _ok._0;
        } else {
          return _bind$5;
        }
        _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, _tmp$7, { _0: "body", _1: _tmp$8 }], 3));
      } else {
        _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      }
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$4, [v_url, _tmp$5]);
      let _tmp$6;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$6 = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$6, (_cont_param) => {
        let _err;
        _L: {
          const _bind$7 = _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS992(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS5128State__0(_cont_param));
          let _tmp$7;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$7 = _ok._0;
          } else {
            const _err$2 = _bind$7;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$8 = _tmp$7;
          if (_tmp$8.$tag === 1) {
            const _Some = _tmp$8;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$7;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$7 = _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$8 = _tmp$7;
      if (_tmp$8.$tag === 1) {
        const _Some = _tmp$8;
        const _payload = _Some._0;
        return _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS992(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS5128State__0(_payload));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
  };
  v_request.val = _p$10;
  const _p$11 = (v_workspace, v_file, v_version) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_request.val, [v_workspace, _M0FP36vectie14moondesk_2dweb6bridge3get(v_file, "path"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_version, "id")]);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$2, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS993(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS5268State__0(_cont_param, v_export_copy, v_file, v_version));
        let _tmp$3;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$3 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$3;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$3 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$4 = _tmp$3;
    if (_tmp$4.$tag === 1) {
      const _Some = _tmp$4;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS993(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS5268State__0(_payload, v_export_copy, v_file, v_version));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_download_version.val = _p$11;
  const _p$12 = (v_workspace, v_data) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("fetch");
    const _p$13 = "/api/preferences/agent-memory";
    const _p$14 = "POST";
    const _tmp$3 = { _0: "method", _1: _p$14 };
    const _p$15 = "application/json";
    const _tmp$4 = { _0: "headers", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "content-type", _1: _p$15 }], 1)) };
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
    const object_8488 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_8488, "workspace_id", v_workspace);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_8488, "expected_revision", 0);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_8488, v_data]);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "stringify", [object_8488]);
    let _tmp$6;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$6 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_p$13, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, { _0: "body", _1: _tmp$6 }], 3))]);
    let _tmp$7;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$7 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$7, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS994(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS5438State__1(_cont_param, _cont, _err_cont));
        let _tmp$8;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$8 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$9 = _tmp$8;
        if (_tmp$9.$tag === 1) {
          const _Some = _tmp$9;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$8;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$8 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$9 = _tmp$8;
    if (_tmp$9.$tag === 1) {
      const _Some = _tmp$9;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS994(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS5438State__1(_payload, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_preference_change.val = _p$12;
  const _p$13 = (v_host, v_options, v_version) => {
    const _tmp$2 = v_el.val;
    const _p$14 = "details";
    const _p$15 = "";
    const _p$16 = "version-rule";
    const v_section = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$14, _p$15, _p$16]);
    const _tmp$3 = v_el.val;
    const _p$17 = "summary";
    const _p$18 = "Use next time";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_section, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$17, _p$18])]);
    const _tmp$4 = v_el.val;
    const _p$19 = "form";
    const _p$20 = "";
    const _p$21 = "version-rule";
    const v_form = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$19, _p$20, _p$21]);
    const _tmp$5 = v_el.val;
    const _p$22 = "input";
    const v_label = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_p$22]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_label, "required", true);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_label, "maxLength", 120);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "t");
    const _p$23 = "Name this rule";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_label, "placeholder", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$23]));
    const _p$24 = "aria-label";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_label, "setAttribute", [_p$24, _M0FP36vectie14moondesk_2dweb6bridge3get(v_label, "placeholder")]);
    const _tmp$7 = v_el.val;
    const _p$25 = "textarea";
    const v_rule = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$25]);
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "t");
    const _p$26 = "What should future drafts do?";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_rule, "placeholder", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_p$26]));
    const _p$27 = "aria-label";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_rule, "setAttribute", [_p$27, _M0FP36vectie14moondesk_2dweb6bridge3get(v_rule, "placeholder")]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_rule, "required", true);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_rule, "maxLength", 4000);
    const _tmp$9 = v_el.val;
    const _p$28 = "p";
    const _p$29 = "";
    const _p$30 = "status-line";
    const v_status = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$28, _p$29, _p$30]);
    const _p$31 = "role";
    const _p$32 = "status";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_status, "setAttribute", [_p$31, _p$32]);
    const _tmp$10 = v_literal.val;
    const _p$33 = "p";
    const _p$34 = "";
    const v_preview = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_p$33, _p$34]);
    const _tmp$11 = v_el.val;
    const _p$35 = "button";
    const _p$36 = "Save for this MoonBook";
    const _p$37 = "primary-button";
    const v_submit = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_p$35, _p$36, _p$37]);
    const _p$38 = "submit";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_submit, "type", _p$38);
    const _p$39 = () => {
      let _tmp$12;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(v_label, "value"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_rule, "value")))) {
        const _p$40 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_label, "value"), "trim", []))} · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rule, "value"), "trim", []))}`;
        _tmp$12 = _p$40;
      } else {
        const _p$40 = "";
        _tmp$12 = _p$40;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_preview, "textContent", _tmp$12);
      const _p$40 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_label, "value"), "trim", []));
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_submit, "disabled", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$40, () => {
        const _p$41 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rule, "value"), "trim", []));
        return _p$41;
      }));
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_update = _p$39;
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_label, "oninput", _M0FP36vectie14moondesk_2dweb6bridge3put(v_rule, "oninput", v_update));
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_update, []);
    const _tmp$12 = v_literal.val;
    const _p$40 = "small";
    const _p$41 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_options, "path"))} · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_stamp.val, [v_version]))}`;
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_form, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [_p$40, _p$41]), v_label, v_rule, v_preview, v_submit, v_status]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_section, "append", [v_form]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_host, "append", [v_section]);
    const _p$42 = (v_event) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_event, "preventDefault", []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_submit, "disabled"))) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_submit, "disabled", true);
      const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "t");
      const _p$43 = "Saving…";
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$13, [_p$43]);
      let _tmp$14;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$14 = _ok._0;
      } else {
        return _bind$4;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_status, "textContent", _tmp$14);
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const v_undo = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        const _tmp$15 = v_preference_change.val;
        const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_options, "workspace");
        const _p$44 = "convention";
        const _tmp$17 = { _0: "kind", _1: _p$44 };
        const _p$45 = "workspace";
        const _tmp$18 = { _0: "scope", _1: _p$45 };
        const _tmp$19 = { _0: "enabled", _1: true };
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_label, "value"), "trim", []);
        let _tmp$20;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$20 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$21 = { _0: "label", _1: _tmp$20 };
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rule, "value"), "trim", []);
        let _tmp$22;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$22 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$15, [_tmp$16, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$17, _tmp$18, _tmp$19, _tmp$21, { _0: "detail", _1: _tmp$22 }, { _0: "source", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "path", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_options, "path") }, { _0: "version_id", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_version, "id") }, { _0: "digest", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_version, "digest") }, { _0: "created_at", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_version, "created_at") }], 4)) }], 6))]);
        let _tmp$23;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$23 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$23, (_cont_param) => {
          let _err;
          _L: {
            const _bind$10 = _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS998(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS5738State__0(_cont_param, bindings, v_el, v_literal, v_action, v_preference_change, v_options, v_section, v_status, v_undo));
            let _bind$11;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _bind$11 = _ok._0;
            } else {
              const _err$2 = _bind$10;
              _err = _err$2._0;
              break _L;
            }
            if (_bind$11 === undefined) {
              return;
            } else {
              const _Some = _bind$11;
              const _payload = _Some;
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$24;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$24 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$25 = _tmp$24;
        if (_tmp$25.$tag === 1) {
          const _Some = _tmp$25;
          const _payload = _Some._0;
          return _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS998(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS5738State__0(_payload, bindings, v_el, v_literal, v_action, v_preference_change, v_options, v_section, v_status, v_undo));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS995(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS5698State__0(_cont_param, bindings, v_status, v_submit));
          let _tmp$15;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$15 = _ok._0;
          } else {
            const _err$2 = _bind$6;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$16 = _tmp$15;
          if (_tmp$16.$tag === 1) {
            const _Some = _tmp$16;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _bind$6;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _bind$6 = _ok._0;
      } else {
        return _bind$5;
      }
      if (_bind$6 === undefined) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      } else {
        const _Some = _bind$6;
        const _payload = _Some;
        return _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS995(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS5698State__0(_payload, bindings, v_status, v_submit));
      }
    });
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_form, "onsubmit", _p$42);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_revision_rule.val = _p$13;
  const _p$14 = (v_host, v_options) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_workspace = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_path = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_task = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_status = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_bar = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_body = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_reload = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_error = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_data = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_picker = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_generation = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_busy = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_save = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _p$15 = (v_content, v_proof) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_busy.val)) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      v_busy.val = true;
      v_busy.val;
      const _tmp$2 = v_status.val;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "t");
      const _p$16 = "Saving…";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_p$16]);
      let _tmp$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$4 = _ok._0;
      } else {
        return _bind$3;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "textContent", _tmp$4);
      const _defer = () => {
        v_busy.val = false;
        v_busy.val;
      };
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$3, _err_cont$3) => {
          const _tmp$5 = v_request.val;
          const _tmp$6 = v_workspace.val;
          const _tmp$7 = v_path.val;
          const _p$17 = "";
          const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$5, [_tmp$6, _tmp$7, _p$17, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "expected_content", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_data.val, "content") }, { _0: "content", _1: v_content }, { _0: "proof", _1: v_proof }, { _0: "task_id", _1: _M0FP36vectie14moondesk_2dweb6bridge11alternative(v_task.val, () => {
            const _p$18 = "";
            return _p$18;
          }) }], 4))]);
          let _tmp$8;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$8 = _ok._0;
          } else {
            return _bind$5;
          }
          const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$8, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$7 = _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS1005(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS6528State__0(_cont_param, bindings, v_literal, v_action, v_stamp, v_compare_lines, v_export_copy, v_revision_rule, v_host, v_options, v_path, v_status, v_bar, v_body, v_reload, v_data, v_picker, v_generation, v_content, v_proof));
              let _bind$8;
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _bind$8 = _ok._0;
              } else {
                const _err$3 = _bind$7;
                _err$2 = _err$3._0;
                break _L$2;
              }
              if (_bind$8 === undefined) {
                return;
              } else {
                const _Some = _bind$8;
                const _payload = _Some;
                _cont$3(_payload);
                return;
              }
            }
            _err_cont$3(_err$2);
          }, _err_cont$3);
          let _tmp$9;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$9 = _ok._0;
          } else {
            return _bind$6;
          }
          const _tmp$10 = _tmp$9;
          if (_tmp$10.$tag === 1) {
            const _Some = _tmp$10;
            const _payload = _Some._0;
            return _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS1005(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS6528State__0(_payload, bindings, v_literal, v_action, v_stamp, v_compare_lines, v_export_copy, v_revision_rule, v_host, v_options, v_path, v_status, v_bar, v_body, v_reload, v_data, v_picker, v_generation, v_content, v_proof));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$5 = _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS1004(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS6478State__2(_cont_param, v_error, _defer));
            let _tmp$5;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$5 = _ok._0;
            } else {
              const _err$3 = _bind$5;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err$2);
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$5 = _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS1004(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS64719_2adefer__try_2f379(_cont_param, _defer));
            let _tmp$5;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$5 = _ok._0;
            } else {
              const _err$3 = _bind$5;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err$2);
        });
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$5 === undefined) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          return _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS1004(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS6478State__2(_payload, v_error, _defer));
        }
      }
      return _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS1004(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS64719_2adefer__try_2f379(_err, _defer));
    });
    v_save.val = _p$15;
    v_workspace.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_options, "workspace");
    v_path.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_options, "path");
    const v_run = _M0FP36vectie14moondesk_2dweb6bridge3get(v_options, "run");
    v_task.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_options, "task");
    const _tmp$2 = v_el.val;
    const _p$16 = "p";
    const _p$17 = "Loading…";
    const _p$18 = "status-line";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_p$16, _p$17, _p$18]);
    let _tmp$3;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$3 = _ok._0;
    } else {
      return _bind$3;
    }
    v_status.val = _tmp$3;
    const _tmp$4 = v_status.val;
    const _p$19 = "role";
    const _p$20 = "status";
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "setAttribute", [_p$19, _p$20]);
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$5 = v_el.val;
    const _p$21 = "div";
    const _p$22 = "";
    const _p$23 = "version-bar";
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$5, [_p$21, _p$22, _p$23]);
    let _tmp$6;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$6 = _ok._0;
    } else {
      return _bind$5;
    }
    v_bar.val = _tmp$6;
    const _tmp$7 = v_el.val;
    const _p$24 = "section";
    const _p$25 = "";
    const _p$26 = "version-body";
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$7, [_p$24, _p$25, _p$26]);
    let _tmp$8;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$8 = _ok._0;
    } else {
      return _bind$6;
    }
    v_body.val = _tmp$8;
    const _p$27 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_render_versions.val, [v_host, v_options]);
    v_reload.val = _p$27;
    const _tmp$9 = v_literal.val;
    const _p$28 = "strong";
    const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$9, [_p$28, v_path.val]);
    let _tmp$10;
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _tmp$10 = _ok._0;
    } else {
      return _bind$7;
    }
    const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_host, "replaceChildren", [_tmp$10, v_bar.val, v_status.val, v_body.val]);
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      _ok._0;
    } else {
      return _bind$8;
    }
    const _p$29 = (v_failure) => {
      const _tmp$11 = v_status.val;
      const _tmp$12 = v_el.val;
      const _p$30 = "span";
      const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [_p$30, _M0FP36vectie14moondesk_2dweb6bridge3get(v_failure, "message")]);
      const _tmp$14 = v_action.val;
      const _p$31 = "Reload";
      const _tmp$15 = v_reload.val;
      const _p$32 = "refresh";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "replaceChildren", [_tmp$13, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$14, [_p$31, _tmp$15, _p$32])]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    v_error.val = _p$29;
    v_data.val = _M0FP36vectie14moondesk_2dweb6bridge7missing;
    const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_request.val, [v_workspace.val, v_path.val]);
      let _tmp$11;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$11 = _ok._0;
      } else {
        return _bind$10;
      }
      const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$11, (_cont_param) => {
        let _err;
        _L: {
          const _bind$12 = _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS1006(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7098State__0(_cont_param, v_data));
          let _bind$13;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _bind$13 = _ok._0;
          } else {
            const _err$2 = _bind$12;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$13 === undefined) {
            return;
          } else {
            const _Some = _bind$13;
            const _payload = _Some;
            _cont$2(_payload);
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$12;
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _tmp$12 = _ok._0;
      } else {
        return _bind$11;
      }
      const _tmp$13 = _tmp$12;
      if (_tmp$13.$tag === 1) {
        const _Some = _tmp$13;
        const _payload = _Some._0;
        return _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS1006(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS7098State__0(_payload, v_data));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$10 = _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS1003(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS6438State__1(_cont_param, bindings, v_el, v_literal, v_action, v_select, v_stamp, v_table_path, v_parse, v_receipt_for_number, v_browse_tables, v_occurrences, v_column_evidence, v_compare_proof, v_compare_lines, v_export_copy, v_source_rows, v_request, v_revision_rule, v_render_versions, v_host, v_options, v_workspace, v_path, v_status, v_bar, v_body, v_error, v_data, v_picker, v_generation, v_busy, v_save, v_run, _cont, _err_cont));
        let _tmp$11;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$11 = _ok._0;
        } else {
          const _err$2 = _bind$10;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$12 = _tmp$11;
        if (_tmp$12.$tag === 1) {
          const _Some = _tmp$12;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$10;
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      _bind$10 = _ok._0;
    } else {
      return _bind$9;
    }
    if (_bind$10 === undefined) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _Some = _bind$10;
      const _payload = _Some;
      return _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initializeN16_2aasync__driverS1003(new _M0DTP36vectie14moondesk_2dweb26work__version__runtime__js68_24vectie_2fmoondesk_2dweb_2fwork__version__runtime__js_2einitializeL5StateS6438State__1(_payload, bindings, v_el, v_literal, v_action, v_select, v_stamp, v_table_path, v_parse, v_receipt_for_number, v_browse_tables, v_occurrences, v_column_evidence, v_compare_proof, v_compare_lines, v_export_copy, v_source_rows, v_request, v_revision_rule, v_render_versions, v_host, v_options, v_workspace, v_path, v_status, v_bar, v_body, v_error, v_data, v_picker, v_generation, v_busy, v_save, v_run, _cont, _err_cont));
    }
  });
  v_render_versions.val = _p$14;
  const _p$15 = (v_tag, arg_1, arg_2) => {
    const v_label = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => {
      const _p$16 = "";
      return _p$16;
    });
    const v_cls = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_2, () => {
      const _p$16 = "";
      return _p$16;
    });
    const v_node = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "createElement", [v_tag]);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_cls)) {
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_node, "className", v_cls);
    }
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_node, "textContent", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "t"), [v_label]));
    return v_node;
  };
  v_el.val = _p$15;
  const _p$16 = (v_tag, v_value) => {
    const v_node = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "userContent"), [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_el.val, [v_tag])]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_node, "textContent", v_value);
    return v_node;
  };
  v_literal.val = _p$16;
  const _p$17 = (v_label, v_click, v_icon) => {
    const _tmp$2 = v_el.val;
    const _p$18 = "button";
    const _p$19 = "secondary-button";
    const v_button = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$18, v_label, _p$19]);
    const _p$20 = "button";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "type", _p$20);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_icon)) {
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "setIconButton"), [v_button, v_icon, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "t"), [v_label])]);
    }
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "onclick", v_click);
    return v_button;
  };
  v_action.val = _p$17;
  const _p$18 = (v_label, v_entries) => {
    const _tmp$2 = v_el.val;
    const _p$19 = "select";
    const v_input = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$19]);
    const _p$20 = "aria-label";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_input, "setAttribute", [_p$20, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "t"), [v_label])]);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_entries);
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$4) {
        const item_790 = _bind$5[_];
        const v_key = _M0FP36vectie14moondesk_2dweb6bridge3get(item_790, "0");
        const v_text = _M0FP36vectie14moondesk_2dweb6bridge3get(item_790, "1");
        const _tmp$4 = v_literal.val;
        const _p$21 = "option";
        const v_option = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$21, v_text]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_option, "value", v_key);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_input, "append", [v_option]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return v_input;
  };
  v_select.val = _p$18;
  const _p$19 = (v_version) => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Date"), [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_version, "created_at")])]), "toLocaleString", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "uiLocale"), [])]);
  v_stamp.val = _p$19;
  const _p$20 = (v_path) => {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$21 = "\\.(csv|tsv)$";
    const _p$22 = "i";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$21, _p$22]), "test", [v_path]);
  };
  v_table_path.val = _p$20;
  const _p$21 = (v_data, v_path) => {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseTaskCsv");
    let _tmp$3;
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$22 = "\\.tsv$";
    const _p$23 = "i";
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$22, _p$23]), "test", [v_path]))) {
      const _p$24 = "\t";
      _tmp$3 = _p$24;
    } else {
      const _p$24 = ",";
      _tmp$3 = _p$24;
    }
    return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [v_data, _tmp$3]);
  };
  v_parse.val = _p$21;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "occurrences", _1: v_occurrences.val }, { _0: "columnEvidence", _1: v_column_evidence.val }, { _0: "compareProof", _1: v_compare_proof.val }, { _0: "downloadVersion", _1: v_download_version.val }, { _0: "revisionRule", _1: v_revision_rule.val }, { _0: "renderVersions", _1: v_render_versions.val }], 6));
}

const deskModule = _M0FP36vectie14moondesk_2dweb26work__version__runtime__js10initialize({"t": deskImport0["uiText"], "uiLocale": deskImport0["uiLocale"], "userContent": deskImport0["userContent"], "parseTaskCsv": deskImport1["parseTaskCsv"], "iconMarkup": deskImport2["iconMarkup"], "setIconButton": deskImport2["setIconButton"]});
export const occurrences = deskModule["occurrences"];
export const columnEvidence = deskModule["columnEvidence"];
export const compareProof = deskModule["compareProof"];
export const downloadVersion = deskModule["downloadVersion"];
export const revisionRule = deskModule["revisionRule"];
export const renderVersions = deskModule["renderVersions"];
