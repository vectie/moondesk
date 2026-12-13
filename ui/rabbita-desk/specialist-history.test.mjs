// Generated from ui/desk-web/specialist_history_test_mjs/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "./test-realms.mjs"
import * as deskImport1 from "node:test"
import * as deskImport2 from "node:assert/strict"
import * as deskImport3 from "node:fs/promises"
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
function _M0DTPC15error5Error52vectie_2fmoondesk_2dweb_2fbridge_2eInvalid_2eInvalid(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error52vectie_2fmoondesk_2dweb_2fbridge_2eInvalid_2eInvalid.prototype.$tag = 3;
function _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled() {}
_M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled.prototype.$tag = 2;
var _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled__ = new _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled();
function _M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__.prototype.$tag = 1;
function _M0DTPC15error5Error51moonbitlang_2fasync_2fjs__async_2eJsError_2eJsError(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error51moonbitlang_2fasync_2fjs__async_2eJsError_2eJsError.prototype.$tag = 0;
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
var _M0MP319moonbit_2dcommunity7rabbita2js7Error__10cause__ffi = (self) => self.cause;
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
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS948State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS948State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS9411_2awhile__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS9411_2awhile__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS948State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS948State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS1448State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS1448State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS1448State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS1448State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS1448State__2(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS1448State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS1448State__3(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS1448State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS1448State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
}
_M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS1448State__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS1488State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS1488State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS1488State__1(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS1488State__1.prototype.$tag = 1;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS908State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS908State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS1408State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS1408State__0.prototype.$tag = 0;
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
var _M0FP15Error13_2amethods__2 = { _0: "moonbitlang/core/builtin.Cancelled.Cancelled", _1: _M0FP15Error22_2ato__string__default };
var _M0FP15Error13_2amethods__3 = { _0: "vectie/moondesk-web/bridge.Invalid.Invalid", _1: _M0FP15Error22_2ato__string__default };
var _M0FP15Error10_2amethods = [_M0FP15Error13_2amethods__0, _M0FP15Error13_2amethods__1, _M0FP15Error13_2amethods__2, _M0FP15Error13_2amethods__3];
var _M0MPB4Iter4nextN6constrS107GRP411moonbitlang5async8internal9coroutine9CoroutineE = 0;
var _M0MPB4Iter4nextN6constrS108GRP411moonbitlang5async8internal9coroutine9CoroutineE = 0;
var _M0MPB4Iter4IterN6constrS117GRP411moonbitlang5async8internal9coroutine9CoroutineE = 0;
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP36vectie14moondesk_2dweb6bridge7missing = _M0FP36vectie14moondesk_2dweb6bridge6global("undefined");
var _M0FPB4seed = _M0FPB12random__seed();
const _bind = [];
const _tmp = _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind, 0, 0), undefined);
const _bind$2 = [];
var _M0FPC35async8internal9coroutine9scheduler = new _M0TPC35async8internal9coroutine9Scheduler(0, undefined, _tmp, _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind$2, 0, 0), undefined));
var _M0FP411moonbitlang5async8internal9coroutine9scheduler = _M0FPC35async8internal9coroutine9scheduler;
var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS430 = 1;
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
function _M0MPB6Logger13write__objectGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, obj) {
  _M0IP319moonbit_2dcommunity7rabbita2js5ValuePB4Show6output(obj, self);
}
function _M0MPB4Iter4nextGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  const _func = self.f;
  const result = _func();
  const _bind$3 = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS108GRP411moonbitlang5async8internal9coroutine9CoroutineE;
  } else {
    if (_bind$3 === undefined) {
    } else {
      const _Some = _bind$3;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS107GRP411moonbitlang5async8internal9coroutine9CoroutineE;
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
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS117GRP411moonbitlang5async8internal9coroutine9CoroutineE;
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
      return _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS430;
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
function _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS436(_state) {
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
      const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS436(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_cont_param));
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
    return _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS436(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_payload));
  }
}
function _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS450(_state) {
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
        if (_err.$tag === 2) {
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
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS450(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_cont_param, coro));
          if (_bind$8 === -1) {
            return;
          } else {
            return;
          }
        }, (_cont_param) => {
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS450(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_cont_param, coro));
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
          _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS450(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_payload, coro));
        }
        break _L;
      }
      _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS450(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_err, coro));
    }
  };
  coro.state = new _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(run);
  _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later, coro);
  _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros, coro);
  return coro;
}
function _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _$42$cancellation_handler$47$167 = _state$2;
        const _err = _$42$cancellation_handler$47$167._0;
        if (_err.$tag === 2) {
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_cont_param));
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
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_err));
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_cont_param, _defer));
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_cont_param, _defer));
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
          return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_payload, _defer));
        }
      }
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_err, _defer));
    }
  }
}
function _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS532GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
  if (_state.$tag === 0) {
    const _$42$cancellation_handler$47$176 = _state;
    const _err = _$42$cancellation_handler$47$176._0;
    if (_err.$tag === 2) {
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
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS532GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param));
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
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS532GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_cont_param));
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
      return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS532GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload));
    } else {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
    }
  }
  return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS532GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_err));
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
function _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_cont_param, _controller, _defer));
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
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_err, _controller, _defer));
  } else {
    let _err;
    _L: {
      const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelGuE((_cont$2, _err_cont$2) => _M0FP411moonbitlang5async8internal9coroutine7suspend(_cont$2, _err_cont$2), (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_cont_param, _defer));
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
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err, _defer));
  }
}
function _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
        if (_try_err.$tag === 2) {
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
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_cont_param, resolve, reject, _defer));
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
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_cont_param, reject, _defer));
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
          return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_payload, resolve, reject, _defer));
        }
      }
      return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_err, reject, _defer));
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
function _M0FP36vectie14moondesk_2dweb6bridge12throw__error(error) {
  const signal = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("AbortSignal"), "abort", [error]);
  return _M0FP36vectie14moondesk_2dweb6bridge4call(signal, "throwIfAborted", []);
}
function _M0FP36vectie14moondesk_2dweb6bridge7checked(action) {
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(action, undefined);
}
function _M0FP36vectie14moondesk_2dweb6bridge7invalid(error) {
  return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moondesk_2dweb6bridge7InvalidE3Err(new _M0DTPC15error5Error52vectie_2fmoondesk_2dweb_2fbridge_2eInvalid_2eInvalid(error));
}
function _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS785(_state) {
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
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS785(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_cont_param));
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
    return _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS785(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS804(_state) {
  const _$42$try$47$151 = _state;
  const _try_err = _$42$try$47$151._0;
  let cause;
  _L: {
    switch (_try_err.$tag) {
      case 2: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_try_err);
      }
      case 1: {
        const _Error_ = _try_err;
        const _cause = _Error_._0;
        cause = _cause;
        break _L;
      }
      case 3: {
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
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS804(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_cont_param));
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
    return _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS804(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_err));
  }, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__);
  return _p$2;
}
function _M0FP36vectie14moondesk_2dweb6bridge15factory_2einner(build, base) {
  const host = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "bind", [_M0FP36vectie14moondesk_2dweb6bridge11null__value]);
  const proto = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "create", [_M0FP36vectie14moondesk_2dweb6bridge3get(base, "prototype")]);
  _M0FP36vectie14moondesk_2dweb6bridge3put(host, "prototype", proto);
  const _p$2 = (_discard_, args) => {
    const instance = build(args);
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "setPrototypeOf", [instance, proto]);
  };
  const init = _p$2;
  return _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Proxy"), [host, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "construct", _1: init }], 1))]);
}
function _M0FP36vectie14moondesk_2dweb6bridge7factory(build, base$46$opt) {
  let base;
  if (base$46$opt.$tag === 1) {
    const _Some = base$46$opt;
    base = _Some._0;
  } else {
    base = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
  }
  return _M0FP36vectie14moondesk_2dweb6bridge15factory_2einner(build, base);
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
function _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(callback, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge6invoke(callback, args));
}
function _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS846(_state) {
  if (_state.$tag === 0) {
    const _State_0 = _state;
    const _cont_param = _State_0._0;
    return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok(_cont_param));
  } else {
    const _$42$try$47$186 = _state;
    const _try_err = _$42$try$47$186._0;
    switch (_try_err.$tag) {
      case 2: {
        return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE3Err(_try_err);
      }
      case 1: {
        const _Error_ = _try_err;
        const _cause = _Error_._0;
        return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(_cause));
      }
      case 3: {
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
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS846(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(_cont_param));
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
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS846(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(_cont_param));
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
      return _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS846(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(_payload));
    }
  }
  return _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS846(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(_err));
}
function _M0FP36vectie14moondesk_2dweb6bridge7resolve(item, _cont, _err_cont) {
  return _M0FP36vectie14moondesk_2dweb6bridge4wait(() => item, _cont, _err_cont);
}
function _M0FP36vectie14moondesk_2dweb6bridge8variadic(f) {
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Proxy");
  const _p$2 = (_discard_, _discard_$2, args) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(f, [args]);
  return _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [f, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "apply", _1: _p$2 }], 1))]);
}
function _M0FP36vectie14moondesk_2dweb6bridge6remove(target, key) {
  return _M0FP36vectie14moondesk_2dweb6bridge7present(target) ? _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Reflect"), "deleteProperty", [target, key]) : true;
}
function _M0FP36vectie14moondesk_2dweb6bridge13checked__call(target, key, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge4call(target, key, args));
}
function _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(target, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge9construct(target, args));
}
function _M0FP36vectie14moondesk_2dweb30specialist__history__test__mjs10initializeN16_2aasync__driverS887(_state) {
  const _State_0 = _state;
  const v_prior = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_prior);
  const _bind$4 = _bind$3.len;
  const _bind$5 = _bind$3.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const item_4164 = _bind$5[_];
      const v_key = _M0FP36vectie14moondesk_2dweb6bridge3get(item_4164, "0");
      const v_descriptor = _M0FP36vectie14moondesk_2dweb6bridge3get(item_4164, "1");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_descriptor)) {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "defineProperty", [_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), v_key, v_descriptor]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
      } else {
        _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_key));
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (_cont_param.$tag === 1) {
  } else {
    const _Err = _cont_param;
    const _cause = _Err._0;
    _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb30specialist__history__test__mjs10initializeN16_2aasync__driverS888(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_calls = _State_0._3;
        const v_runtime = _State_0._2;
        const bindings = _State_0._1;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_runtime.val, "maybeRestoreFixture", []);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_calls, "length");
        const _p$2 = "late history may not erase prepared text or references";
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$4, 0, _p$2]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$5 = v_runtime.val;
        const _p$3 = "";
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "setPreparedHistoryFixture", [_p$3, true]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_runtime.val, "maybeRestoreFixture", []);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_calls, "length");
        const _p$4 = "selected knowledge survives even after the user clears the prompt";
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "equal", [_tmp$7, 0, _p$4]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$8 = v_runtime.val;
        const _p$5 = "";
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "setPreparedHistoryFixture", [_p$5, false]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_runtime.val, "maybeRestoreFixture", []);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_calls, "length");
        const _p$6 = "ordinary empty conversation still restores";
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "equal", [_tmp$10, 1, _p$6]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_calls, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_calls, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), _M0FP36vectie14moondesk_2dweb6bridge4text(1))]);
        const _p$7 = "restore-thread";
        const _p$8 = "previous-thread";
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$11, "deepEqual", [_tmp$12, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$7, _p$8])]);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_calls, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), _M0FP36vectie14moondesk_2dweb6bridge4text(4))]);
        let _tmp$14;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$14 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$14, "restore_kind");
        const _p$9 = "automatic";
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$13, "equal", [_tmp$15, _p$9]);
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_runtime.val, "setPreparedHistoryFixture", []);
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_runtime.val, "explicitlyResumeFixture", []);
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_calls, "length"), 2]);
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _ok._0;
        } else {
          return _bind$16;
        }
        const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_calls, _M0FP36vectie14moondesk_2dweb6bridge4text(1)), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_calls, _M0FP36vectie14moondesk_2dweb6bridge4text(1)), _M0FP36vectie14moondesk_2dweb6bridge4text(1))]);
        const _p$10 = "restore-thread";
        const _p$11 = "previous-thread";
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$16, "deepEqual", [_tmp$17, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$10, _p$11])]);
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_calls, _M0FP36vectie14moondesk_2dweb6bridge4text(1)), _M0FP36vectie14moondesk_2dweb6bridge4text(4))]);
        let _tmp$19;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$19 = _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$19, "restore_kind");
        const _p$12 = "explicit";
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$18, "equal", [_tmp$20, _p$12]);
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _$42$while_1 = _state$2;
        const _err_cont = _$42$while_1._4;
        const v_i = _$42$while_1._3;
        const v_calls$2 = _$42$while_1._2;
        const v_runtime$2 = _$42$while_1._1;
        const bindings$2 = _$42$while_1._0;
        const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_i.val, 8, "<");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$13)) {
          const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("Promise"), "resolve", []);
          let _tmp$21;
          if (_bind$20.$tag === 1) {
            const _ok = _bind$20;
            _tmp$21 = _ok._0;
          } else {
            return _bind$20;
          }
          const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$21, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$22 = _M0FP36vectie14moondesk_2dweb30specialist__history__test__mjs10initializeN16_2aasync__driverS888(_cont, new _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS948State__2(_cont_param, bindings$2, v_runtime$2, v_calls$2, v_i, _err_cont));
              let _bind$23;
              if (_bind$22.$tag === 1) {
                const _ok = _bind$22;
                _bind$23 = _ok._0;
              } else {
                const _err$2 = _bind$22;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$23 === undefined) {
                return;
              } else {
                const _Some = _bind$23;
                const _payload = _Some;
                _cont(_payload);
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _tmp$22;
          if (_bind$21.$tag === 1) {
            const _ok = _bind$21;
            _tmp$22 = _ok._0;
          } else {
            return _bind$21;
          }
          const _tmp$23 = _tmp$22;
          if (_tmp$23.$tag === 1) {
            const _Some = _tmp$23;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS948State__2(_payload, bindings$2, v_runtime$2, v_calls$2, v_i, _err_cont);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS948State__0(undefined, bindings$2, v_runtime$2, v_calls$2);
          continue _L;
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._5;
        const v_i$2 = _State_2._4;
        const v_calls$3 = _State_2._3;
        const v_runtime$3 = _State_2._2;
        const bindings$3 = _State_2._1;
        v_i$2.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_i$2.val, 1);
        v_i$2.val;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS9411_2awhile__1(bindings$3, v_runtime$3, v_calls$3, v_i$2, _err_cont$2);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb30specialist__history__test__mjs10initializeN16_2aasync__driverS889(_state) {
  const _State_0 = _state;
  const v_release = _State_0._2;
  const v_previous = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_release.val, []);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_previous);
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const item_6699 = _bind$6[_];
      const v_key = _M0FP36vectie14moondesk_2dweb6bridge3get(item_6699, "0");
      const v_descriptor = _M0FP36vectie14moondesk_2dweb6bridge3get(item_6699, "1");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_descriptor)) {
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "defineProperty", [_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), v_key, v_descriptor]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
      } else {
        _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_key));
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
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
    const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_failure);
    let _tmp$3;
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _tmp$3 = _ok._0;
    } else {
      return _bind$7;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$3));
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb30specialist__history__test__mjs10initializeN16_2aasync__driverS890(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_sent = _State_0._2;
        const bindings = _State_0._1;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [v_sent, _M0FP36vectie14moondesk_2dweb6bridge4list([5, 6, 7])]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const v_sent$2 = _State_1._3;
        const v_runtime = _State_1._2;
        const bindings$2 = _State_1._1;
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_runtime.val, "currentThreads", []);
        let v_both;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          v_both = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _p$2 = (v_t) => {
          const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_t, "draft"));
          return _p$3;
        };
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_both, "find", [_p$2]);
        let _tmp$4;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$4 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$4, "chat"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "content");
        const _p$3 = "Independent edit";
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$5, _p$3]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _p$4 = (v_t) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_t, "draft");
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_both, "find", [_p$4]);
        let _tmp$7;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$7 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$7, "chat");
        const _p$5 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "at", [_p$5]);
        let _tmp$9;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$9 = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$9, "content");
        const _p$6 = "Local change";
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "equal", [_tmp$10, _p$6]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_runtime.val, "persistCurrentThread", []);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_runtime.val, "flushFixture", []);
        let _tmp$11;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$11 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$11, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$13 = _M0FP36vectie14moondesk_2dweb30specialist__history__test__mjs10initializeN16_2aasync__driverS890(new _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS1448State__0(_cont_param, bindings$2, v_sent$2));
            let _bind$14;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _bind$14 = _ok._0;
            } else {
              const _err$2 = _bind$13;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$14 === undefined) {
              return;
            } else {
              const _Some = _bind$14;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$12;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$12 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$13 = _tmp$12;
        if (_tmp$13.$tag === 1) {
          const _Some = _tmp$13;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS1448State__0(_payload, bindings$2, v_sent$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._6;
        const _cont$2 = _State_2._5;
        const v_state = _State_2._4;
        const v_sent$3 = _State_2._3;
        const v_runtime$2 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert"), "deepEqual", [v_sent$3, _M0FP36vectie14moondesk_2dweb6bridge4list([5, 6])]);
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_runtime$2.val, "localFixture", []);
        let _tmp$15;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$15 = _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$14, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$15, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "revision"), 7]);
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_runtime$2.val, "localFixture", []);
        let _tmp$17;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$17 = _ok._0;
        } else {
          return _bind$16;
        }
        const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$17, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "position"), "prompt");
        const _p$7 = "Unsent";
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$16, "equal", [_tmp$18, _p$7]);
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "chat");
        const _p$8 = "user";
        const _tmp$20 = { _0: "role", _1: _p$8 };
        const _p$9 = "Local change";
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$19, "push", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$20, { _0: "content", _1: _p$9 }], 2))]);
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_runtime$2.val, "persistCurrentThread", []);
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_runtime$2.val, "flushFixture", []);
        let _tmp$21;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$21 = _ok._0;
        } else {
          return _bind$20;
        }
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$21, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$22 = _M0FP36vectie14moondesk_2dweb30specialist__history__test__mjs10initializeN16_2aasync__driverS890(new _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS1448State__1(_cont_param, bindings$3, v_runtime$2, v_sent$3, _cont$2, _err_cont$2));
            let _bind$23;
            if (_bind$22.$tag === 1) {
              const _ok = _bind$22;
              _bind$23 = _ok._0;
            } else {
              const _err$2 = _bind$22;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$23 === undefined) {
              return;
            } else {
              const _Some = _bind$23;
              const _payload = _Some;
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$22;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$22 = _ok._0;
        } else {
          return _bind$21;
        }
        const _tmp$23 = _tmp$22;
        if (_tmp$23.$tag === 1) {
          const _Some = _tmp$23;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS1448State__1(_payload, bindings$3, v_runtime$2, v_sent$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._6;
        const _cont$3 = _State_3._5;
        const v_state$2 = _State_3._4;
        const v_sent$4 = _State_3._3;
        const v_runtime$3 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
        const _p$10 = (v_resolve) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("setImmediate"), [v_resolve]);
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$24, [_p$10]);
        let _tmp$25;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$25 = _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$25, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$24 = _M0FP36vectie14moondesk_2dweb30specialist__history__test__mjs10initializeN16_2aasync__driverS890(new _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS1448State__2(_cont_param, bindings$4, v_runtime$3, v_sent$4, v_state$2, _cont$3, _err_cont$3));
            let _bind$25;
            if (_bind$24.$tag === 1) {
              const _ok = _bind$24;
              _bind$25 = _ok._0;
            } else {
              const _err$2 = _bind$24;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$25 === undefined) {
              return;
            } else {
              const _Some = _bind$25;
              const _payload = _Some;
              _cont$3(_payload);
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$26;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$26 = _ok._0;
        } else {
          return _bind$23;
        }
        const _tmp$27 = _tmp$26;
        if (_tmp$27.$tag === 1) {
          const _Some = _tmp$27;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS1448State__2(_payload, bindings$4, v_runtime$3, v_sent$4, v_state$2, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._8;
        const _cont$4 = _State_4._7;
        const v_first = _State_4._6;
        const v_state$3 = _State_4._5;
        const v_release = _State_4._4;
        const v_sent$5 = _State_4._3;
        const v_runtime$4 = _State_4._2;
        const bindings$5 = _State_4._1;
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert"), "deepEqual", [v_sent$5, _M0FP36vectie14moondesk_2dweb6bridge4list([5])]);
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_release.val, []);
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _ok._0;
        } else {
          return _bind$25;
        }
        const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(v_first, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$27 = _M0FP36vectie14moondesk_2dweb30specialist__history__test__mjs10initializeN16_2aasync__driverS890(new _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS1448State__3(_cont_param, bindings$5, v_runtime$4, v_sent$5, v_state$3, _cont$4, _err_cont$4));
            let _bind$28;
            if (_bind$27.$tag === 1) {
              const _ok = _bind$27;
              _bind$28 = _ok._0;
            } else {
              const _err$2 = _bind$27;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$28 === undefined) {
              return;
            } else {
              const _Some = _bind$28;
              const _payload = _Some;
              _cont$4(_payload);
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$28;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _tmp$28 = _ok._0;
        } else {
          return _bind$26;
        }
        const _tmp$29 = _tmp$28;
        if (_tmp$29.$tag === 1) {
          const _Some = _tmp$29;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS1448State__3(_payload, bindings$5, v_runtime$4, v_sent$5, v_state$3, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb30specialist__history__test__mjs10initializeN16_2aasync__driverS891(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_body = _State_0._2;
      const v_sent = _State_0._1;
      const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_sent, "length"), 3);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
        const _tmp$3 = { _0: "status", _1: 409 };
        const _p$3 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
          const object_5280 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_5280, v_body.val]);
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_5280, "revision", 8);
          const _p$4 = "Newer report";
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_5280, "title", _p$4);
          const _p$5 = "user";
          const _tmp$4 = { _0: "role", _1: _p$5 };
          const _p$6 = "Independent edit";
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_5280, "entries", _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, { _0: "content", _1: _p$6 }], 2))]));
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "conversation", _1: object_5280 }], 1))));
        });
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, { _0: "json", _1: _p$3 }], 2))));
      }
      const _tmp$3 = { _0: "ok", _1: true };
      const _tmp$4 = { _0: "status", _1: 200 };
      const _p$3 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
        const object_5446 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_5446, v_body.val]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_5446, "revision", _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_body.val, "expected_revision"), 1));
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(object_5446));
      });
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, { _0: "json", _1: _p$3 }], 3))));
    } else {
      const _State_1 = _state$2;
      const v_body = _State_1._2;
      const v_sent = _State_1._1;
      _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS1488State__0(undefined, v_sent, v_body);
      continue;
    }
  }
}
function _M0FP36vectie14moondesk_2dweb30specialist__history__test__mjs10initialize(bindings) {
  const v_instance = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_setup_conversation = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_flush_fixture = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_local_fixture = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_set_prepared_history_fixture = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_seed_history_fixture = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_explicitly_resume_fixture = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_runtime = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = () => {
    const v_view = _M0FP36vectie14moondesk_2dweb6bridge3get(v_runtime.val, "instance");
    const _p$3 = "weekly";
    const _tmp$2 = { _0: "workspace_id", _1: _p$3 };
    const _p$4 = "weekly-demo";
    const _tmp$3 = { _0: "task_id", _1: _p$4 };
    const _p$5 = "Wiki";
    const _tmp$4 = { _0: "workspace_mode", _1: _p$5 };
    const _p$6 = "weekly.md";
    const _tmp$5 = { _0: "selected_document", _1: _p$6 };
    const _p$7 = "ready";
    const _tmp$6 = { _0: "request_status", _1: _p$7 };
    const _p$8 = "user";
    const _tmp$7 = { _0: "role", _1: _p$8 };
    const _p$9 = "Report";
    const v_server_state = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, { _0: "chat", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, { _0: "content", _1: _p$9 }], 2))]) }], 6));
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_view, "set_serverState", [v_server_state]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_view, "set_pendingTaskTransition", [_M0FP36vectie14moondesk_2dweb6bridge11null__value]);
    const _p$10 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_view, "set_lastThreadPersistenceFingerprint", [_p$10]);
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_instance.val, "serverThreadsByWorkspace");
    const _p$11 = "weekly";
    const _tmp$9 = v_instance.val;
    const _p$12 = "weekly-demo";
    const _tmp$10 = { _0: "conversation_id", _1: _p$12 };
    const _p$13 = "Weekly";
    const _tmp$11 = { _0: "title", _1: _p$13 };
    const _tmp$12 = { _0: "revision", _1: 5 };
    const _p$14 = "weekly.md";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "set", [_p$11, _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "normalizeServerThread", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, _tmp$11, _tmp$12, { _0: "document_path", _1: _p$14 }, { _0: "entries", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_server_state, "chat"), "slice", []) }], 5))])])]);
    return v_server_state;
  };
  v_setup_conversation.val = _p$2;
  const _p$3 = () => {
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "clearTimeout", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_instance.val, "get_pendingConversationWriteTimer", [])]);
    const _tmp$2 = v_instance.val;
    const _p$4 = "weekly::weekly-demo";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "flushConversation", [_p$4]);
  };
  v_flush_fixture.val = _p$3;
  const _p$4 = () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_instance.val, "readStored", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_instance.val, "storageKeys"), "threads"), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))]), "weekly");
  v_local_fixture.val = _p$4;
  const _p$5 = (arg_0, arg_1) => {
    const v_prompt = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => {
      const _p$6 = "Exact specialist brief";
      return _p$6;
    });
    const v_has_context = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => true);
    const _tmp$2 = v_instance.val;
    const _p$6 = "specialist-book";
    const _tmp$3 = { _0: "workspace_id", _1: _p$6 };
    const _p$7 = "Wiki";
    const _tmp$4 = { _0: "workspace_mode", _1: _p$7 };
    const _p$8 = "";
    const _tmp$5 = { _0: "selected_document", _1: _p$8 };
    const _p$9 = "";
    const _tmp$6 = { _0: "task_id", _1: _p$9 };
    const _tmp$7 = { _0: "chat", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) };
    const _tmp$8 = { _0: "request_prompt", _1: v_prompt };
    const _tmp$9 = { _0: "chat_draft_has_context", _1: v_has_context };
    const _p$10 = "Example prepared. Review it and click Send to try your specialist.";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "set_serverState", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, { _0: "request_status", _1: _p$10 }], 8))]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_set_prepared_history_fixture.val = _p$5;
  const _p$6 = () => {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_instance.val, "serverThreadsByWorkspace");
    const _p$7 = "specialist-book";
    const _p$8 = "previous-thread";
    const _tmp$3 = { _0: "id", _1: _p$8 };
    const _p$9 = "";
    const _tmp$4 = { _0: "document", _1: _p$9 };
    const _tmp$5 = { _0: "archived", _1: false };
    const _p$10 = "user";
    const _tmp$6 = { _0: "role", _1: _p$10 };
    const _p$11 = "Unrelated previous work";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "set", [_p$7, _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, { _0: "chat", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, { _0: "content", _1: _p$11 }], 2))]) }], 4))])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_seed_history_fixture.val = _p$6;
  const _p$7 = () => {
    const _tmp$2 = v_instance.val;
    const _p$8 = "restore-thread";
    const _p$9 = "previous-thread";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "emit", [_p$8, _p$9]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_explicitly_resume_fixture.val = _p$7;
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "instantiate");
  const _p$8 = "./workspace-features-runtime.js";
  v_instance.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$8, _M0FP36vectie14moondesk_2dweb6bridge6global("globalThis")]);
  v_runtime.val = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "instance", _1: v_instance.val }, { _0: "setupConversation", _1: v_setup_conversation.val }, { _0: "flushFixture", _1: v_flush_fixture.val }, { _0: "localFixture", _1: v_local_fixture.val }, { _0: "setPreparedHistoryFixture", _1: v_set_prepared_history_fixture.val }, { _0: "seedHistoryFixture", _1: v_seed_history_fixture.val }, { _0: "explicitlyResumeFixture", _1: v_explicitly_resume_fixture.val }, { _0: "persistCurrentThread", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_instance.val, "persistCurrentThread") }, { _0: "currentThreads", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_instance.val, "currentThreads") }, { _0: "pendingConversationWrites", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_instance.val, "pendingConversationWrites") }, { _0: "maybeRestoreFixture", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_instance.val, "maybeRestoreCurrentThread") }, { _0: "loadHistoryFixture", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_instance.val, "loadServerThreads") }], 12));
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$9 = "prepared specialist survives cached and late server history; automatic restore remains distinct from deliberate Resume";
  const _p$10 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _p$11 = "document";
    const _p$12 = "HTMLElement";
    const _p$13 = "fetch";
    const _p$14 = "__moondeskWorkspaceFeaturesDispatch";
    const v_keys = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$11, _p$12, _p$13, _p$14]);
    const _p$15 = (v_key) => _M0FP36vectie14moondesk_2dweb6bridge4list([v_key, _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "getOwnPropertyDescriptor", [_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), v_key])]);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_keys, "map", [_p$15]);
    let v_prior;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_prior = _ok._0;
    } else {
      return _bind$3;
    }
    const v_calls = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const v_resolve_history = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("globalThis");
    const _p$16 = () => _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    const _tmp$6 = { _0: "document", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "querySelector", _1: _p$16 }], 1)) };
    const _tmp$7 = { _0: "HTMLElement", _1: _M0FP36vectie14moondesk_2dweb6bridge7factory((_discard_) => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "create", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "prototype")]), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__) };
    const _p$17 = () => {
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
      const _p$18 = (v_resolve) => {
        v_resolve_history.val = v_resolve;
        v_resolve_history.val;
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$8, [_p$18]);
    };
    const _tmp$8 = { _0: "fetch", _1: _p$17 };
    const _p$18 = (v_args) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_calls, "push", [v_args]);
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "assign", [_tmp$5, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, _tmp$7, _tmp$8, { _0: "__moondeskWorkspaceFeaturesDispatch", _1: _M0FP36vectie14moondesk_2dweb6bridge8variadic(_p$18) }], 4))]);
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_runtime.val, "setPreparedHistoryFixture", []);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_runtime.val, "seedHistoryFixture", []);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_runtime.val, "maybeRestoreFixture", []);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_calls, "length"), 0]);
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _ok._0;
      } else {
        return _bind$9;
      }
      const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_runtime.val, "loadHistoryFixture", []);
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _ok._0;
      } else {
        return _bind$10;
      }
      const _tmp$9 = v_resolve_history.val;
      const _tmp$10 = { _0: "ok", _1: true };
      const _p$19 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$3, _err_cont$3) => {
        const _p$20 = "previous-thread";
        const _tmp$11 = { _0: "conversation_id", _1: _p$20 };
        const _p$21 = "";
        const _tmp$12 = { _0: "document_path", _1: _p$21 };
        const _tmp$13 = { _0: "archived", _1: false };
        const _p$22 = "user";
        const _tmp$14 = { _0: "role", _1: _p$22 };
        const _p$23 = "Old unrelated conversation";
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "conversations", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$11, _tmp$12, _tmp$13, { _0: "entries", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, { _0: "content", _1: _p$23 }], 2))]) }], 4))]) }], 1))));
      });
      const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$9, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, { _0: "json", _1: _p$19 }], 2))]);
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _ok._0;
      } else {
        return _bind$11;
      }
      const v_i = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
      return _M0FP36vectie14moondesk_2dweb30specialist__history__test__mjs10initializeN16_2aasync__driverS888(_cont$2, new _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS9411_2awhile__1(bindings, v_runtime, v_calls, v_i, _err_cont$2));
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb30specialist__history__test__mjs10initializeN16_2aasync__driverS887(new _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS908State__0(_cont_param, v_prior));
        let _tmp$9;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$9 = _ok._0;
        } else {
          const _err$2 = _bind$6;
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
      return _M0FP36vectie14moondesk_2dweb30specialist__history__test__mjs10initializeN16_2aasync__driverS887(new _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS908State__0(_payload, v_prior));
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$9, _p$10]);
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$11 = "resuming a saved report is read-only, queued edits use the acknowledged revision, conflicts keep both copies";
  const _p$12 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _p$13 = "fetch";
    const _p$14 = "localStorage";
    const _p$15 = "document";
    const _p$16 = "HTMLElement";
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$13, _p$14, _p$15, _p$16]);
    const _p$17 = (v_key) => _M0FP36vectie14moondesk_2dweb6bridge4list([v_key, _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "getOwnPropertyDescriptor", [_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), v_key])]);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "map", [_p$17]);
    let v_previous;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_previous = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
    let v_storage;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      v_storage = _ok._0;
    } else {
      return _bind$4;
    }
    const v_sent = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const v_release = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
    const _p$18 = (v_resolve) => {
      v_release.val = v_resolve;
      v_release.val;
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$6, [_p$18]);
    let v_gate;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      v_gate = _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_runtime.val, "setupConversation", []);
    let v_state;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      v_state = _ok._0;
    } else {
      return _bind$6;
    }
    const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("globalThis");
      const _p$19 = "localStorage";
      const _tmp$9 = { _0: "configurable", _1: true };
      const _p$20 = (v_key) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_storage, "get", [v_key]);
      const _tmp$10 = { _0: "getItem", _1: _p$20 };
      const _p$21 = (v_key, v_value) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_storage, "set", [v_key, v_value]);
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "defineProperty", [_tmp$8, _p$19, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$9, { _0: "value", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, { _0: "setItem", _1: _p$21 }], 2)) }], 2))]);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6global("globalThis");
      const _p$22 = () => _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$11, "document", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "querySelector", _1: _p$22 }], 1)));
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "HTMLElement", _M0FP36vectie14moondesk_2dweb6bridge7factory((_discard_) => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "create", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "prototype")]), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__));
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6global("globalThis");
      const _p$23 = (_v__, v_options) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$3, _err_cont$3) => {
        const v_body = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_options, "body")]);
        let _tmp$13;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$13 = _ok._0;
        } else {
          return _bind$9;
        }
        v_body.val = _tmp$13;
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_sent, "push", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_body.val, "expected_revision")]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _p$24 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_sent, "length"), 1);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$24)) {
          const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(v_gate, (_cont_param) => {
            let _err;
            _L: {
              const _bind$12 = _M0FP36vectie14moondesk_2dweb30specialist__history__test__mjs10initializeN16_2aasync__driverS891(new _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS1488State__1(_cont_param, v_sent, v_body));
              let _tmp$14;
              if (_bind$12.$tag === 1) {
                const _ok = _bind$12;
                _tmp$14 = _ok._0;
              } else {
                const _err$2 = _bind$12;
                _err = _err$2._0;
                break _L;
              }
              const _tmp$15 = _tmp$14;
              if (_tmp$15.$tag === 1) {
                const _Some = _tmp$15;
                const _payload = _Some._0;
                _cont$3(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$3(_err);
          }, _err_cont$3);
          let _tmp$14;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _tmp$14 = _ok._0;
          } else {
            return _bind$11;
          }
          const _tmp$15 = _tmp$14;
          if (_tmp$15.$tag === 1) {
            const _Some = _tmp$15;
            const _payload = _Some._0;
            return _M0FP36vectie14moondesk_2dweb30specialist__history__test__mjs10initializeN16_2aasync__driverS891(new _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS1488State__1(_payload, v_sent, v_body));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          return _M0FP36vectie14moondesk_2dweb30specialist__history__test__mjs10initializeN16_2aasync__driverS891(new _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS1488State__0(undefined, v_sent, v_body));
        }
      });
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$12, "fetch", _p$23);
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_runtime.val, "persistCurrentThread", []);
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _ok._0;
      } else {
        return _bind$9;
      }
      const _p$24 = "Unsent";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "request_prompt", _p$24);
      const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_runtime.val, "persistCurrentThread", []);
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _ok._0;
      } else {
        return _bind$10;
      }
      const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_runtime.val, "pendingConversationWrites"), "size"), 0]);
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _ok._0;
      } else {
        return _bind$11;
      }
      const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_runtime.val, "localFixture", []);
      let _tmp$14;
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        _tmp$14 = _ok._0;
      } else {
        return _bind$12;
      }
      const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$13, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$14, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "revision"), 5]);
      if (_bind$13.$tag === 1) {
        const _ok = _bind$13;
        _ok._0;
      } else {
        return _bind$13;
      }
      const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "chat");
      const _p$25 = "user";
      const _tmp$16 = { _0: "role", _1: _p$25 };
      const _p$26 = "First edit";
      const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$15, "push", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$16, { _0: "content", _1: _p$26 }], 2))]);
      if (_bind$14.$tag === 1) {
        const _ok = _bind$14;
        _ok._0;
      } else {
        return _bind$14;
      }
      const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_runtime.val, "persistCurrentThread", []);
      if (_bind$15.$tag === 1) {
        const _ok = _bind$15;
        _ok._0;
      } else {
        return _bind$15;
      }
      const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_runtime.val, "flushFixture", []);
      let v_first;
      if (_bind$16.$tag === 1) {
        const _ok = _bind$16;
        v_first = _ok._0;
      } else {
        return _bind$16;
      }
      const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "chat");
      const _p$27 = "user";
      const _tmp$18 = { _0: "role", _1: _p$27 };
      const _p$28 = "Next edit";
      const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$17, "push", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$18, { _0: "content", _1: _p$28 }], 2))]);
      if (_bind$17.$tag === 1) {
        const _ok = _bind$17;
        _ok._0;
      } else {
        return _bind$17;
      }
      const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_runtime.val, "persistCurrentThread", []);
      if (_bind$18.$tag === 1) {
        const _ok = _bind$18;
        _ok._0;
      } else {
        return _bind$18;
      }
      const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_runtime.val, "flushFixture", []);
      let _tmp$19;
      if (_bind$19.$tag === 1) {
        const _ok = _bind$19;
        _tmp$19 = _ok._0;
      } else {
        return _bind$19;
      }
      const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$19, (_cont_param) => {
        let _err;
        _L: {
          const _bind$21 = _M0FP36vectie14moondesk_2dweb30specialist__history__test__mjs10initializeN16_2aasync__driverS890(new _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS1448State__4(_cont_param, bindings, v_runtime, v_sent, v_release, v_state, v_first, _cont$2, _err_cont$2));
          let _bind$22;
          if (_bind$21.$tag === 1) {
            const _ok = _bind$21;
            _bind$22 = _ok._0;
          } else {
            const _err$2 = _bind$21;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$22 === undefined) {
            return;
          } else {
            const _Some = _bind$22;
            const _payload = _Some;
            _cont$2(_payload);
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$20;
      if (_bind$20.$tag === 1) {
        const _ok = _bind$20;
        _tmp$20 = _ok._0;
      } else {
        return _bind$20;
      }
      const _tmp$21 = _tmp$20;
      if (_tmp$21.$tag === 1) {
        const _Some = _tmp$21;
        const _payload = _Some._0;
        return _M0FP36vectie14moondesk_2dweb30specialist__history__test__mjs10initializeN16_2aasync__driverS890(new _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS1448State__4(_payload, bindings, v_runtime, v_sent, v_release, v_state, v_first, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$8 = _M0FP36vectie14moondesk_2dweb30specialist__history__test__mjs10initializeN16_2aasync__driverS889(new _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS1408State__0(_cont_param, v_previous, v_release));
        let _tmp$7;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$7 = _ok._0;
        } else {
          const _err$2 = _bind$8;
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
    let _bind$8;
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _bind$8 = _ok._0;
    } else {
      return _bind$7;
    }
    if (_bind$8 === undefined) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _Some = _bind$8;
      const _payload = _Some;
      return _M0FP36vectie14moondesk_2dweb30specialist__history__test__mjs10initializeN16_2aasync__driverS889(new _M0DTP36vectie14moondesk_2dweb30specialist__history__test__mjs72_24vectie_2fmoondesk_2dweb_2fspecialist__history__test__mjs_2einitializeL5StateS1408State__0(_payload, v_previous, v_release));
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$11, _p$12]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moondesk_2dweb30specialist__history__test__mjs10initialize({"instantiate": deskImport0["instantiate"], "test": deskImport1["default"], "assert": deskImport2["default"], "readFile": deskImport3["readFile"]});
