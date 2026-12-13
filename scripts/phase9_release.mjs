#!/usr/bin/env node
// Generated from ui/desk-web/phase9_release_mjs/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "node:crypto"
import * as deskImport1 from "node:fs/promises"
import * as deskImport2 from "node:path"
import * as deskImport3 from "node:child_process"
import * as deskImport4 from "node:url"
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
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS2618State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS2618State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS2618State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS2618State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS2618State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS2618State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS3208State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS3208State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS3208State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS3208State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS3208State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS3208State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS3208State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS3208State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS3208State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS3208State__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__5.prototype.$tag = 5;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__6(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__6.prototype.$tag = 6;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__7(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__7.prototype.$tag = 7;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__8(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__8.prototype.$tag = 8;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS6628State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS6628State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS6628State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS6628State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS6628State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS6628State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7208State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7208State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7208State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7208State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7208State__2(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7208State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7209_2afor__3(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7209_2afor__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7208State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7208State__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7208State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7208State__5.prototype.$tag = 5;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7209_2afor__6(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7209_2afor__6.prototype.$tag = 6;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7208State__7(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7208State__7.prototype.$tag = 7;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7119_2afor__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7119_2afor__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__4(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__5.prototype.$tag = 5;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__6(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__6.prototype.$tag = 6;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__7(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__7.prototype.$tag = 7;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__8(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__8.prototype.$tag = 8;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__9(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__9.prototype.$tag = 9;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS9978State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS9978State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS9978State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS9978State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS9978State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS9978State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS9978State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS9978State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS9978State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS9978State__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS10048State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS10048State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__1(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__2(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__3(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__4(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__5(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__5.prototype.$tag = 5;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__6(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__6.prototype.$tag = 6;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS2128State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS2128State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS2088State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS2088State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS2458State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS2458State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS2658State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS2658State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS6428State__0(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS6428State__0.prototype.$tag = 0;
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
var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS419 = 1;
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
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0IPC16string6StringPB4Show10to__string(self) {
  return self;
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
      return _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS419;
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
function _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS425(_state) {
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
      const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS425(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_cont_param));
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
    return _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS425(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_payload));
  }
}
function _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS439(_state) {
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
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS439(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_cont_param, coro));
          if (_bind$8 === -1) {
            return;
          } else {
            return;
          }
        }, (_cont_param) => {
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS439(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_cont_param, coro));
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
          _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS439(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_payload, coro));
        }
        break _L;
      }
      _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS439(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_err, coro));
    }
  };
  coro.state = new _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(run);
  _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later, coro);
  _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros, coro);
  return coro;
}
function _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS479GuE(_state) {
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS479GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_cont_param));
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
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS479GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_err));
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS479GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_cont_param, _defer));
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS479GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_cont_param, _defer));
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
          return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS479GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_payload, _defer));
        }
      }
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS479GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_err, _defer));
    }
  }
}
function _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS521GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS521GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param));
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
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS521GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_cont_param));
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
      return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS521GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload));
    } else {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
    }
  }
  return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS521GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_err));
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
function _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS544GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS544GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS544GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_cont_param, _controller, _defer));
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
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS544GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS544GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_err, _controller, _defer));
  } else {
    let _err;
    _L: {
      const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelGuE((_cont$2, _err_cont$2) => _M0FP411moonbitlang5async8internal9coroutine7suspend(_cont$2, _err_cont$2), (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS544GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS544GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_cont_param, _defer));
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
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS544GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS544GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err, _defer));
  }
}
function _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS610GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS610GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_cont_param, resolve, reject, _defer));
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
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS610GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_cont_param, reject, _defer));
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
          return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS610GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_payload, resolve, reject, _defer));
        }
      }
      return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS610GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_err, reject, _defer));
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
function _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(item) ? new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(item) : f();
}
function _M0FP36vectie14moondesk_2dweb6bridge11alternative(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(item) ? item : f();
}
function _M0FP36vectie14moondesk_2dweb6bridge8or__else(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge7present(item) ? item : f();
}
function _M0FP36vectie14moondesk_2dweb6bridge9and__then(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(item) ? f() : item;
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
function _M0FP36vectie14moondesk_2dweb6bridge4kind(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(item) ? "string" : _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(item) ? "boolean" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(item) ? "number" : _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) ? "undefined" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol(item) ? "symbol" : _M0FP36vectie14moondesk_2dweb6bridge7present(_M0FP36vectie14moondesk_2dweb6bridge3get(item, "call")) ? "function" : "object";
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
function _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS779(_state) {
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
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS779(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_cont_param));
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
    return _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS779(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS798(_state) {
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
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS798(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_cont_param));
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
    return _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS798(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_err));
  }, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__);
  return _p$2;
}
function _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(callback, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge6invoke(callback, args));
}
function _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS822(_state) {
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
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS822(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(_cont_param));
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
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS822(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(_cont_param));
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
      return _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS822(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(_payload));
    }
  }
  return _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS822(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(_err));
}
function _M0FP36vectie14moondesk_2dweb6bridge7resolve(item, _cont, _err_cont) {
  return _M0FP36vectie14moondesk_2dweb6bridge4wait(() => item, _cont, _err_cont);
}
function _M0FP36vectie14moondesk_2dweb6bridge13checked__call(target, key, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge4call(target, key, args));
}
function _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS855(_state) {
  const _State_0 = _state;
  const v_file = _State_0._3;
  const v_fail = _State_0._2;
  const v_exit = _State_0._1;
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
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "code");
    const _p$2 = "ENOENT";
    const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$2);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$3)) {
      const _tmp$3 = v_fail.val;
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exit.val, "missing");
      const _p$4 = `missing ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_file)}`;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_tmp$4, _p$4]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "exitCode"))) {
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_failure);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$3));
    }
    const _tmp$3 = v_fail.val;
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exit.val, "invalid");
    const _p$4 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_file)}: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "message"))}`;
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_tmp$4, _p$4]);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS856(_state) {
  const _State_0 = _state;
  const _arg = _State_0._4;
  const _arg$2 = _State_0._3;
  const v_file = _State_0._2;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "parse", [_cont_param]);
  let _tmp$2;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$2 = _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$3 = _tmp$2;
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path"), "basename", [v_file]);
  let _tmp$4;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$4 = _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_arg$2, [_tmp$3, _tmp$4]);
  let _tmp$5;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$5 = _ok._0;
  } else {
    return _bind$5;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
}
function _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS857(_state) {
  const _State_0 = _state;
  const _arg = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "update", [_cont_param]);
  let _tmp$2;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$2 = _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$3 = _tmp$2;
  const _p$2 = "hex";
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "digest", [_p$2]);
  let _tmp$4;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$4 = _ok._0;
  } else {
    return _bind$4;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
}
function _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS858(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const v_value = _State_1._3;
        const v_file = _State_1._2;
        const bindings = _State_1._1;
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "writeFile");
        const _p$2 = "wx";
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [v_file, v_value, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "flag", _1: _p$2 }, { _0: "mode", _1: 384 }], 2))]);
        let _tmp$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$4, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$5 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS858(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS2618State__0(_cont_param));
            let _tmp$5;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS2618State__0(_payload);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._5;
        const _cont$2 = _State_2._4;
        const v_value$2 = _State_2._3;
        const v_file$2 = _State_2._2;
        const bindings$2 = _State_2._1;
        const _cont_param = _State_2._0;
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
          const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "code");
          const _p$3 = "ENOENT";
          const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$7, _p$3);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$4)) {
            const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_failure);
            let _tmp$8;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$8 = _ok._0;
            } else {
              return _bind$5;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$8));
          }
        }
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "mkdir");
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "path"), "dirname", [v_file$2]);
        let _tmp$8;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$8 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$7, [_tmp$8, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }], 1))]);
        let _tmp$9;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$9 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$9, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$8 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS858(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS2618State__1(_cont_param$2, bindings$2, v_file$2, v_value$2, _cont$2, _err_cont$2));
            let _tmp$10;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$10 = _ok._0;
            } else {
              const _err$2 = _bind$8;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$11 = _tmp$10;
            if (_tmp$11.$tag === 1) {
              const _Some = _tmp$11;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$10;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$10 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$11 = _tmp$10;
        if (_tmp$11.$tag === 1) {
          const _Some = _tmp$11;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS2618State__1(_payload, bindings$2, v_file$2, v_value$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS859(_state) {
  const _State_0 = _state;
  const v_file = _State_0._3;
  const v_fail = _State_0._2;
  const v_exit = _State_0._1;
  const _tmp$2 = v_fail.val;
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exit.val, "immutable");
  const _p$2 = `refusing overwrite: ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_file)}`;
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$3, _p$2]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS860(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_identity = _State_0._1;
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("console");
        const _p$2 = `release identity written: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_identity, "version"))} ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_identity, "channel"))}`;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "log", [_p$2]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _arg = _State_1._13;
        const _arg$2 = _State_1._12;
        const _arg$3 = _State_1._11;
        const _arg$4 = _State_1._10;
        const _arg$5 = _State_1._9;
        const _arg$6 = _State_1._8;
        const _arg$7 = _State_1._7;
        const _arg$8 = _State_1._6;
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const v_root = _State_1._3;
        const v_write_fresh = _State_1._2;
        const bindings = _State_1._1;
        const _cont_param = _State_1._0;
        const v_identity$2 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_arg$3, _arg$4, _arg$5, _arg$6, _arg$7, _arg$8, _arg, _arg$2, { _0: "update_manifest_sha256", _1: _cont_param }], 9));
        const _tmp$4 = v_write_fresh.val;
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path");
        const _p$3 = "release-identity.json";
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "join", [v_root, _p$3]);
        let _tmp$6;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$6 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$7 = _tmp$6;
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_identity$2, _M0FP36vectie14moondesk_2dweb6bridge11null__value, 2]);
        let _tmp$8;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$8 = _ok._0;
        } else {
          return _bind$5;
        }
        const _p$4 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$8)}\n`;
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$4, [_tmp$7, _p$4]);
        let _tmp$9;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$9 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$9, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$8 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS860(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS3208State__0(_cont_param$2, v_identity$2));
            let _tmp$10;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$10 = _ok._0;
            } else {
              const _err$2 = _bind$8;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$11 = _tmp$10;
            if (_tmp$11.$tag === 1) {
              const _Some = _tmp$11;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$10;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$10 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$11 = _tmp$10;
        if (_tmp$11.$tag === 1) {
          const _Some = _tmp$11;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS3208State__0(_payload, v_identity$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _arg$9 = _State_2._14;
        const _arg$10 = _State_2._13;
        const _arg$11 = _State_2._12;
        const _arg$12 = _State_2._11;
        const _arg$13 = _State_2._10;
        const _arg$14 = _State_2._9;
        const _err_cont$2 = _State_2._8;
        const _cont$2 = _State_2._7;
        const v_updates_path = _State_2._6;
        const v_manifest = _State_2._5;
        const v_root$2 = _State_2._4;
        const v_write_fresh$2 = _State_2._3;
        const v_digest = _State_2._2;
        const bindings$2 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const _arg$15 = { _0: "release_manifest_sha256", _1: _cont_param$2 };
        const _arg$16 = { _0: "update_manifest", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_manifest, "update_manifest") };
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_digest.val, [v_updates_path]);
        let _tmp$12;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$12 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$12, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$10 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS860(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS3208State__1(_cont_param$3, bindings$2, v_write_fresh$2, v_root$2, _cont$2, _err_cont$2, _arg$14, _arg$13, _arg$12, _arg$11, _arg$10, _arg$9, _arg$16, _arg$15));
            let _tmp$13;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _tmp$13 = _ok._0;
            } else {
              const _err$2 = _bind$10;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$14 = _tmp$13;
            if (_tmp$14.$tag === 1) {
              const _Some = _tmp$14;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$13;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$13 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$14 = _tmp$13;
        if (_tmp$14.$tag === 1) {
          const _Some = _tmp$14;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS3208State__1(_payload, bindings$2, v_write_fresh$2, v_root$2, _cont$2, _err_cont$2, _arg$14, _arg$13, _arg$12, _arg$11, _arg$10, _arg$9, _arg$16, _arg$15);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._14;
        const _cont$3 = _State_3._13;
        const v_updates_path$2 = _State_3._12;
        const v_manifest$2 = _State_3._11;
        const v_manifest_path = _State_3._10;
        const v_root$3 = _State_3._9;
        const v_args = _State_3._8;
        const v_write_fresh$3 = _State_3._7;
        const v_digest$2 = _State_3._6;
        const v_version_for_channel = _State_3._5;
        const v_string = _State_3._4;
        const v_fail = _State_3._3;
        const v_exit = _State_3._2;
        const bindings$3 = _State_3._1;
        const _cont_param$3 = _State_3._0;
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_version_for_channel.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_manifest$2, "version"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_manifest$2, "channel")]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$3, "version"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_manifest$2, "version"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$5, () => {
          const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$3, "channel"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_manifest$2, "channel"));
          return _p$6;
        }))) {
          const _tmp$15 = v_fail.val;
          const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exit.val, "drift");
          const _p$6 = "release and update manifest identity mismatch";
          const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$15, [_tmp$16, _p$6]);
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _ok._0;
          } else {
            return _bind$11;
          }
        }
        const _p$6 = "moondesk-release-identity.v1";
        const _arg$17 = { _0: "kind", _1: _p$6 };
        const _p$7 = "MoonDesk";
        const _arg$18 = { _0: "product", _1: _p$7 };
        const _arg$19 = { _0: "version", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_manifest$2, "version") };
        const _arg$20 = { _0: "channel", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_manifest$2, "channel") };
        const _tmp$15 = v_string.val;
        const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(3));
        const _p$8 = "source commit";
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$15, [_tmp$16, _p$8]);
        let _tmp$17;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$17 = _ok._0;
        } else {
          return _bind$11;
        }
        const _arg$21 = { _0: "source_commit", _1: _tmp$17 };
        const _p$9 = "release-manifest.json";
        const _arg$22 = { _0: "release_manifest", _1: _p$9 };
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_digest$2.val, [v_manifest_path]);
        let _tmp$18;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$18 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$18, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$14 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS860(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS3208State__2(_cont_param$4, bindings$3, v_digest$2, v_write_fresh$3, v_root$3, v_manifest$2, v_updates_path$2, _cont$3, _err_cont$3, _arg$22, _arg$21, _arg$20, _arg$19, _arg$18, _arg$17));
            let _tmp$19;
            if (_bind$14.$tag === 1) {
              const _ok = _bind$14;
              _tmp$19 = _ok._0;
            } else {
              const _err$2 = _bind$14;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$20 = _tmp$19;
            if (_tmp$20.$tag === 1) {
              const _Some = _tmp$20;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$19;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$19 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$20 = _tmp$19;
        if (_tmp$20.$tag === 1) {
          const _Some = _tmp$20;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS3208State__2(_payload, bindings$3, v_digest$2, v_write_fresh$3, v_root$3, v_manifest$2, v_updates_path$2, _cont$3, _err_cont$3, _arg$22, _arg$21, _arg$20, _arg$19, _arg$18, _arg$17);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._14;
        const _cont$4 = _State_4._13;
        const v_manifest_path$2 = _State_4._12;
        const v_root$4 = _State_4._11;
        const v_args$2 = _State_4._10;
        const v_write_fresh$4 = _State_4._9;
        const v_digest$3 = _State_4._8;
        const v_json_file = _State_4._7;
        const v_version_for_channel$2 = _State_4._6;
        const v_portable = _State_4._5;
        const v_string$2 = _State_4._4;
        const v_fail$2 = _State_4._3;
        const v_exit$2 = _State_4._2;
        const bindings$4 = _State_4._1;
        const _cont_param$4 = _State_4._0;
        const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "path");
        const _tmp$22 = v_portable.val;
        const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$4, "update_manifest");
        const _p$10 = "manifest.update_manifest";
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$22, [_tmp$23, _p$10]);
        let _tmp$24;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$24 = _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$21, "join", [v_root$4, _tmp$24]);
        let v_updates_path$3;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          v_updates_path$3 = _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_json_file.val, [v_updates_path$3]);
        let _tmp$25;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$25 = _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$25, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$18 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS860(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS3208State__3(_cont_param$5, bindings$4, v_exit$2, v_fail$2, v_string$2, v_version_for_channel$2, v_digest$3, v_write_fresh$4, v_args$2, v_root$4, v_manifest_path$2, _cont_param$4, v_updates_path$3, _cont$4, _err_cont$4));
            let _tmp$26;
            if (_bind$18.$tag === 1) {
              const _ok = _bind$18;
              _tmp$26 = _ok._0;
            } else {
              const _err$2 = _bind$18;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$27 = _tmp$26;
            if (_tmp$27.$tag === 1) {
              const _Some = _tmp$27;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$26;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$26 = _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$27 = _tmp$26;
        if (_tmp$27.$tag === 1) {
          const _Some = _tmp$27;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS3208State__3(_payload, bindings$4, v_exit$2, v_fail$2, v_string$2, v_version_for_channel$2, v_digest$3, v_write_fresh$4, v_args$2, v_root$4, v_manifest_path$2, _cont_param$4, v_updates_path$3, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS861(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_args = _State_0._1;
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("console");
        const _p$2 = `channel metadata written without hosting claim: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(7)))}`;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "log", [_p$2]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _arg = _State_1._14;
        const _arg$2 = _State_1._13;
        const _arg$3 = _State_1._12;
        const _arg$4 = _State_1._11;
        const _arg$5 = _State_1._10;
        const _arg$6 = _State_1._9;
        const _err_cont = _State_1._8;
        const _cont = _State_1._7;
        const v_updates = _State_1._6;
        const v_identity = _State_1._5;
        const v_args$2 = _State_1._4;
        const v_write_fresh = _State_1._3;
        const v_sha = _State_1._2;
        const bindings = _State_1._1;
        const _cont_param = _State_1._0;
        const _tmp$4 = { _0: "release_identity_sha256", _1: _cont_param };
        const _tmp$5 = { _0: "update_manifest", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_identity, "update_manifest") };
        const _tmp$6 = v_sha.val;
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_identity, "update_manifest_sha256");
        const _p$3 = "identity.update_manifest_sha256";
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$6, [_tmp$7, _p$3]);
        let _tmp$8;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$8 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$9 = { _0: "update_manifest_sha256", _1: _tmp$8 };
        const _tmp$10 = { _0: "artifacts", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_updates, "artifacts") };
        const _p$4 = "Install the preceding immutable release after preserving user libraries and settings; never downgrade user data without a tested migration path.";
        const v_metadata = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_arg, _arg$2, _arg$3, _arg$4, _arg$5, _arg$6, _tmp$4, _tmp$5, _tmp$9, _tmp$10, { _0: "rollback", _1: _p$4 }], 11));
        const _tmp$11 = v_write_fresh.val;
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path"), "resolve", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_args$2, _M0FP36vectie14moondesk_2dweb6bridge4text(7))]);
        let _tmp$12;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$12 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$13 = _tmp$12;
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_metadata, _M0FP36vectie14moondesk_2dweb6bridge11null__value, 2]);
        let _tmp$14;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$14 = _ok._0;
        } else {
          return _bind$6;
        }
        const _p$5 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$14)}\n`;
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$11, [_tmp$13, _p$5]);
        let _tmp$15;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$15 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$15, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$9 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS861(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__0(_cont_param$2, v_args$2));
            let _tmp$16;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _tmp$16 = _ok._0;
            } else {
              const _err$2 = _bind$9;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$17 = _tmp$16;
            if (_tmp$17.$tag === 1) {
              const _Some = _tmp$17;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$16;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$16 = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$17 = _tmp$16;
        if (_tmp$17.$tag === 1) {
          const _Some = _tmp$17;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__0(_payload, v_args$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._14;
        const _cont$2 = _State_2._13;
        const v_updates$2 = _State_2._12;
        const v_identity$2 = _State_2._11;
        const v_targets = _State_2._10;
        const v_channel = _State_2._9;
        const v_release_root = _State_2._8;
        const v_args$3 = _State_2._7;
        const v_write_fresh$2 = _State_2._6;
        const v_digest = _State_2._5;
        const v_sha$2 = _State_2._4;
        const v_fail = _State_2._3;
        const v_exit = _State_2._2;
        const bindings$2 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_cont_param$2)) {
          const _tmp$18 = v_fail.val;
          const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exit.val, "drift");
          const _p$6 = "release identity digest drift";
          const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$18, [_tmp$19, _p$6]);
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _ok._0;
          } else {
            return _bind$9;
          }
        }
        const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_updates$2, "version"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_identity$2, "version"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$6, () => {
          const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_updates$2, "channel"), v_channel);
          return _p$7;
        }))) {
          const _tmp$18 = v_fail.val;
          const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exit.val, "drift");
          const _p$7 = "release identity and update manifest identity mismatch";
          const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$18, [_tmp$19, _p$7]);
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _ok._0;
          } else {
            return _bind$9;
          }
        }
        const _p$7 = "moondesk-update-channel.v1";
        const _arg$7 = { _0: "kind", _1: _p$7 };
        const _arg$8 = { _0: "channel", _1: v_channel };
        const _arg$9 = { _0: "version", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_identity$2, "version") };
        const _arg$10 = { _0: "compatibility", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "platform", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_targets, "platform") }, { _0: "architectures", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_targets, "architectures") }, { _0: "minimum_macos", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_targets, "minimum_macos") }], 3)) };
        const _arg$11 = { _0: "hosted", _1: false };
        const _p$8 = "release-identity.json";
        const _arg$12 = { _0: "release_identity", _1: _p$8 };
        const _tmp$18 = v_digest.val;
        const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "path");
        const _p$9 = "release-identity.json";
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$19, "join", [v_release_root, _p$9]);
        let _tmp$20;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$20 = _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$18, [_tmp$20]);
        let _tmp$21;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$21 = _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$21, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$12 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS861(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__1(_cont_param$3, bindings$2, v_sha$2, v_write_fresh$2, v_args$3, v_identity$2, v_updates$2, _cont$2, _err_cont$2, _arg$12, _arg$11, _arg$10, _arg$9, _arg$8, _arg$7));
            let _tmp$22;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _tmp$22 = _ok._0;
            } else {
              const _err$2 = _bind$12;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$23 = _tmp$22;
            if (_tmp$23.$tag === 1) {
              const _Some = _tmp$23;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$22;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$22 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$23 = _tmp$22;
        if (_tmp$23.$tag === 1) {
          const _Some = _tmp$23;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__1(_payload, bindings$2, v_sha$2, v_write_fresh$2, v_args$3, v_identity$2, v_updates$2, _cont$2, _err_cont$2, _arg$12, _arg$11, _arg$10, _arg$9, _arg$8, _arg$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _arg$13 = _State_3._15;
        const _err_cont$3 = _State_3._14;
        const _cont$3 = _State_3._13;
        const v_updates$3 = _State_3._12;
        const v_identity$3 = _State_3._11;
        const v_targets$2 = _State_3._10;
        const v_channel$2 = _State_3._9;
        const v_release_root$2 = _State_3._8;
        const v_args$4 = _State_3._7;
        const v_write_fresh$3 = _State_3._6;
        const v_digest$2 = _State_3._5;
        const v_sha$3 = _State_3._4;
        const v_fail$2 = _State_3._3;
        const v_exit$2 = _State_3._2;
        const bindings$3 = _State_3._1;
        const _cont_param$3 = _State_3._0;
        const _p$10 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_arg$13, _cont_param$3);
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__2(_p$10, bindings$3, v_exit$2, v_fail$2, v_sha$3, v_digest$2, v_write_fresh$3, v_args$4, v_release_root$2, v_channel$2, v_targets$2, v_identity$3, v_updates$3, _cont$3, _err_cont$3);
        continue _L;
      }
      case 4: {
        const _State_4 = _state$2;
        const _arg$14 = _State_4._16;
        const _err_cont$4 = _State_4._15;
        const _cont$4 = _State_4._14;
        const v_updates$4 = _State_4._13;
        const v_updates_path = _State_4._12;
        const v_identity$4 = _State_4._11;
        const v_targets$3 = _State_4._10;
        const v_channel$3 = _State_4._9;
        const v_release_root$3 = _State_4._8;
        const v_args$5 = _State_4._7;
        const v_write_fresh$4 = _State_4._6;
        const v_digest$3 = _State_4._5;
        const v_sha$4 = _State_4._4;
        const v_fail$3 = _State_4._3;
        const v_exit$3 = _State_4._2;
        const bindings$4 = _State_4._1;
        const _cont_param$4 = _State_4._0;
        const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_arg$14, _cont_param$4);
        const check_0 = _p$11;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(check_0)) {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__2(check_0, bindings$4, v_exit$3, v_fail$3, v_sha$4, v_digest$3, v_write_fresh$4, v_args$5, v_release_root$3, v_channel$3, v_targets$3, v_identity$4, v_updates$4, _cont$4, _err_cont$4);
          continue _L;
        } else {
          const _tmp$24 = v_sha$4.val;
          const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_identity$4, "update_manifest_sha256");
          const _p$12 = "identity.update_manifest_sha256";
          const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$24, [_tmp$25, _p$12]);
          let _arg$15;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _arg$15 = _ok._0;
          } else {
            return _bind$12;
          }
          const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_digest$3.val, [v_updates_path]);
          let _tmp$26;
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _tmp$26 = _ok._0;
          } else {
            return _bind$13;
          }
          const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$26, (_cont_param$5) => {
            let _err;
            _L$2: {
              const _bind$15 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS861(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__3(_cont_param$5, bindings$4, v_exit$3, v_fail$3, v_sha$4, v_digest$3, v_write_fresh$4, v_args$5, v_release_root$3, v_channel$3, v_targets$3, v_identity$4, v_updates$4, _cont$4, _err_cont$4, _arg$15));
              let _tmp$27;
              if (_bind$15.$tag === 1) {
                const _ok = _bind$15;
                _tmp$27 = _ok._0;
              } else {
                const _err$2 = _bind$15;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$28 = _tmp$27;
              if (_tmp$28.$tag === 1) {
                const _Some = _tmp$28;
                const _payload = _Some._0;
                _cont$4(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$4(_err);
          }, _err_cont$4);
          let _tmp$27;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _tmp$27 = _ok._0;
          } else {
            return _bind$14;
          }
          const _tmp$28 = _tmp$27;
          if (_tmp$28.$tag === 1) {
            const _Some = _tmp$28;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__3(_payload, bindings$4, v_exit$3, v_fail$3, v_sha$4, v_digest$3, v_write_fresh$4, v_args$5, v_release_root$3, v_channel$3, v_targets$3, v_identity$4, v_updates$4, _cont$4, _err_cont$4, _arg$15);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._15;
        const _cont$5 = _State_5._14;
        const v_updates_path$2 = _State_5._13;
        const v_manifest_path = _State_5._12;
        const v_identity$5 = _State_5._11;
        const v_targets$4 = _State_5._10;
        const v_channel$4 = _State_5._9;
        const v_release_root$4 = _State_5._8;
        const v_args$6 = _State_5._7;
        const v_write_fresh$5 = _State_5._6;
        const v_digest$4 = _State_5._5;
        const v_sha$5 = _State_5._4;
        const v_fail$4 = _State_5._3;
        const v_exit$4 = _State_5._2;
        const bindings$5 = _State_5._1;
        const _cont_param$5 = _State_5._0;
        const _tmp$24 = v_sha$5.val;
        const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_identity$5, "release_manifest_sha256");
        const _p$12 = "identity.release_manifest_sha256";
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$24, [_tmp$25, _p$12]);
        let _arg$15;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _arg$15 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_digest$4.val, [v_manifest_path]);
        let _tmp$26;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$26 = _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$26, (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$15 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS861(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__4(_cont_param$6, bindings$5, v_exit$4, v_fail$4, v_sha$5, v_digest$4, v_write_fresh$5, v_args$6, v_release_root$4, v_channel$4, v_targets$4, v_identity$5, v_updates_path$2, _cont_param$5, _cont$5, _err_cont$5, _arg$15));
            let _tmp$27;
            if (_bind$15.$tag === 1) {
              const _ok = _bind$15;
              _tmp$27 = _ok._0;
            } else {
              const _err$2 = _bind$15;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$28 = _tmp$27;
            if (_tmp$28.$tag === 1) {
              const _Some = _tmp$28;
              const _payload = _Some._0;
              _cont$5(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
        let _tmp$27;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$27 = _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$28 = _tmp$27;
        if (_tmp$28.$tag === 1) {
          const _Some = _tmp$28;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__4(_payload, bindings$5, v_exit$4, v_fail$4, v_sha$5, v_digest$4, v_write_fresh$5, v_args$6, v_release_root$4, v_channel$4, v_targets$4, v_identity$5, v_updates_path$2, _cont_param$5, _cont$5, _err_cont$5, _arg$15);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._17;
        const _cont$6 = _State_6._16;
        const v_manifest_path$2 = _State_6._15;
        const v_identity$6 = _State_6._14;
        const v_targets$5 = _State_6._13;
        const v_channel$5 = _State_6._12;
        const v_release_root$5 = _State_6._11;
        const v_args$7 = _State_6._10;
        const v_write_fresh$6 = _State_6._9;
        const v_digest$5 = _State_6._8;
        const v_json_file = _State_6._7;
        const v_version_for_channel = _State_6._6;
        const v_portable = _State_6._5;
        const v_sha$6 = _State_6._4;
        const v_fail$5 = _State_6._3;
        const v_exit$5 = _State_6._2;
        const bindings$6 = _State_6._1;
        const _cont_param$6 = _State_6._0;
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_version_for_channel.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_identity$6, "version"), v_channel$5]);
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        const _p$13 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_identity$6, "channel"), v_channel$5);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$13)) {
          const _tmp$29 = v_fail$5.val;
          const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exit$5.val, "drift");
          const _p$14 = "requested channel differs from release identity";
          const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$29, [_tmp$30, _p$14]);
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _ok._0;
          } else {
            return _bind$16;
          }
        }
        const _tmp$29 = v_portable.val;
        const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_identity$6, "update_manifest");
        const _p$14 = "identity.update_manifest";
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$29, [_tmp$30, _p$14]);
        let v_update_manifest;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          v_update_manifest = _ok._0;
        } else {
          return _bind$16;
        }
        const _p$15 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$6, "update_manifest"), v_update_manifest);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$15)) {
          const _tmp$31 = v_fail$5.val;
          const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exit$5.val, "drift");
          const _p$16 = "release identity update manifest mismatch";
          const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$31, [_tmp$32, _p$16]);
          if (_bind$17.$tag === 1) {
            const _ok = _bind$17;
            _ok._0;
          } else {
            return _bind$17;
          }
        }
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "path"), "join", [v_release_root$5, v_update_manifest]);
        let v_updates_path$3;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          v_updates_path$3 = _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_json_file.val, [v_updates_path$3]);
        let _tmp$31;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$31 = _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$31, (_cont_param$7) => {
          let _err;
          _L$2: {
            const _bind$20 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS861(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__5(_cont_param$7, bindings$6, v_exit$5, v_fail$5, v_sha$6, v_digest$5, v_write_fresh$6, v_args$7, v_release_root$5, v_channel$5, v_targets$5, v_identity$6, v_manifest_path$2, v_updates_path$3, _cont$6, _err_cont$6));
            let _tmp$32;
            if (_bind$20.$tag === 1) {
              const _ok = _bind$20;
              _tmp$32 = _ok._0;
            } else {
              const _err$2 = _bind$20;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$33 = _tmp$32;
            if (_tmp$33.$tag === 1) {
              const _Some = _tmp$33;
              const _payload = _Some._0;
              _cont$6(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$6(_err);
        }, _err_cont$6);
        let _tmp$32;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$32 = _ok._0;
        } else {
          return _bind$19;
        }
        const _tmp$33 = _tmp$32;
        if (_tmp$33.$tag === 1) {
          const _Some = _tmp$33;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__5(_payload, bindings$6, v_exit$5, v_fail$5, v_sha$6, v_digest$5, v_write_fresh$6, v_args$7, v_release_root$5, v_channel$5, v_targets$5, v_identity$6, v_manifest_path$2, v_updates_path$3, _cont$6, _err_cont$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 7: {
        const _State_7 = _state$2;
        const _err_cont$7 = _State_7._15;
        const _cont$7 = _State_7._14;
        const v_targets$6 = _State_7._13;
        const v_channel$6 = _State_7._12;
        const v_release_root$6 = _State_7._11;
        const v_args$8 = _State_7._10;
        const v_write_fresh$7 = _State_7._9;
        const v_digest$6 = _State_7._8;
        const v_json_file$2 = _State_7._7;
        const v_version_for_channel$2 = _State_7._6;
        const v_portable$2 = _State_7._5;
        const v_sha$7 = _State_7._4;
        const v_fail$6 = _State_7._3;
        const v_exit$6 = _State_7._2;
        const bindings$7 = _State_7._1;
        const _cont_param$7 = _State_7._0;
        const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$7, "path");
        const _p$16 = "release-manifest.json";
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$34, "join", [v_release_root$6, _p$16]);
        let v_manifest_path$3;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          v_manifest_path$3 = _ok._0;
        } else {
          return _bind$20;
        }
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_json_file$2.val, [v_manifest_path$3]);
        let _tmp$35;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$35 = _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$35, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$23 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS861(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__6(_cont_param$8, bindings$7, v_exit$6, v_fail$6, v_sha$7, v_portable$2, v_version_for_channel$2, v_json_file$2, v_digest$6, v_write_fresh$7, v_args$8, v_release_root$6, v_channel$6, v_targets$6, _cont_param$7, v_manifest_path$3, _cont$7, _err_cont$7));
            let _tmp$36;
            if (_bind$23.$tag === 1) {
              const _ok = _bind$23;
              _tmp$36 = _ok._0;
            } else {
              const _err$2 = _bind$23;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$37 = _tmp$36;
            if (_tmp$37.$tag === 1) {
              const _Some = _tmp$37;
              const _payload = _Some._0;
              _cont$7(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$7(_err);
        }, _err_cont$7);
        let _tmp$36;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$36 = _ok._0;
        } else {
          return _bind$22;
        }
        const _tmp$37 = _tmp$36;
        if (_tmp$37.$tag === 1) {
          const _Some = _tmp$37;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__6(_payload, bindings$7, v_exit$6, v_fail$6, v_sha$7, v_portable$2, v_version_for_channel$2, v_json_file$2, v_digest$6, v_write_fresh$7, v_args$8, v_release_root$6, v_channel$6, v_targets$6, _cont_param$7, v_manifest_path$3, _cont$7, _err_cont$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_8 = _state$2;
        const _err_cont$8 = _State_8._14;
        const _cont$8 = _State_8._13;
        const v_channel$7 = _State_8._12;
        const v_release_root$7 = _State_8._11;
        const v_args$9 = _State_8._10;
        const v_write_fresh$8 = _State_8._9;
        const v_digest$7 = _State_8._8;
        const v_json_file$3 = _State_8._7;
        const v_version_for_channel$3 = _State_8._6;
        const v_portable$3 = _State_8._5;
        const v_sha$8 = _State_8._4;
        const v_fail$7 = _State_8._3;
        const v_exit$7 = _State_8._2;
        const bindings$8 = _State_8._1;
        const _cont_param$8 = _State_8._0;
        const _tmp$38 = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$8, "kind");
        const _p$17 = "moondesk-supported-targets.v1";
        const _p$18 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$38, _p$17);
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$18, () => {
          const _tmp$39 = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$8, "platform");
          const _p$19 = "macos";
          const _p$20 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$39, _p$19);
          return _p$20;
        }), () => {
          const _tmp$39 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$19 = "^\\d+\\.\\d+$";
          const _p$20 = "";
          const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$39, [_p$19, _p$20]), "test", [_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$8, "minimum_macos")]);
          let _tmp$40;
          if (_bind$24.$tag === 1) {
            const _ok = _bind$24;
            _tmp$40 = _ok._0;
          } else {
            return _bind$24;
          }
          const _p$21 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$40);
          return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$21);
        });
        let _tmp$39;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$39 = _ok._0;
        } else {
          return _bind$23;
        }
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_tmp$39, () => {
          const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$8, "architectures")]);
          let _tmp$40;
          if (_bind$25.$tag === 1) {
            const _ok = _bind$25;
            _tmp$40 = _ok._0;
          } else {
            return _bind$25;
          }
          const _p$19 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$40);
          return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$19);
        });
        let _tmp$40;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$40 = _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_tmp$40, () => {
          const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$8, "architectures"), "length"), 0);
          return _p$19;
        }), () => {
          const _tmp$41 = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$8, "architectures");
          const _p$19 = (v_value) => {
            const _tmp$42 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
            const _p$20 = "^[a-z0-9_]+$";
            const _p$21 = "";
            const _p$22 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$42, [_p$20, _p$21]), "test", [v_value]));
            return _p$22;
          };
          return _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$41, "some", [_p$19]);
        });
        let _tmp$41;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _tmp$41 = _ok._0;
        } else {
          return _bind$25;
        }
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$41)) {
          const _tmp$42 = v_fail$7.val;
          const _tmp$43 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exit$7.val, "invalid");
          const _p$19 = "supported target policy is invalid";
          const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$42, [_tmp$43, _p$19]);
          if (_bind$26.$tag === 1) {
            const _ok = _bind$26;
            _ok._0;
          } else {
            return _bind$26;
          }
        }
        const _tmp$42 = v_json_file$3.val;
        const _tmp$43 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "path");
        const _p$19 = "release-identity.json";
        const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$43, "join", [v_release_root$7, _p$19]);
        let _tmp$44;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _tmp$44 = _ok._0;
        } else {
          return _bind$26;
        }
        const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$42, [_tmp$44]);
        let _tmp$45;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _tmp$45 = _ok._0;
        } else {
          return _bind$27;
        }
        const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$45, (_cont_param$9) => {
          let _err;
          _L$2: {
            const _bind$29 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS861(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__7(_cont_param$9, bindings$8, v_exit$7, v_fail$7, v_sha$8, v_portable$3, v_version_for_channel$3, v_json_file$3, v_digest$7, v_write_fresh$8, v_args$9, v_release_root$7, v_channel$7, _cont_param$8, _cont$8, _err_cont$8));
            let _tmp$46;
            if (_bind$29.$tag === 1) {
              const _ok = _bind$29;
              _tmp$46 = _ok._0;
            } else {
              const _err$2 = _bind$29;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$47 = _tmp$46;
            if (_tmp$47.$tag === 1) {
              const _Some = _tmp$47;
              const _payload = _Some._0;
              _cont$8(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$8(_err);
        }, _err_cont$8);
        let _tmp$46;
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _tmp$46 = _ok._0;
        } else {
          return _bind$28;
        }
        const _tmp$47 = _tmp$46;
        if (_tmp$47.$tag === 1) {
          const _Some = _tmp$47;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__7(_payload, bindings$8, v_exit$7, v_fail$7, v_sha$8, v_portable$3, v_version_for_channel$3, v_json_file$3, v_digest$7, v_write_fresh$8, v_args$9, v_release_root$7, v_channel$7, _cont_param$8, _cont$8, _err_cont$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS862(_state) {
  const _State_0 = _state;
  const v_version_for_channel = _State_0._6;
  const v_portable = _State_0._5;
  const v_sha = _State_0._4;
  const v_object = _State_0._3;
  const v_fail = _State_0._2;
  const v_exit = _State_0._1;
  const _cont_param = _State_0._0;
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "kind");
  const _p$2 = "moondesk-update-channel.v1";
  const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$2);
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$3)) {
    const _tmp$3 = v_fail.val;
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exit.val, "invalid");
    const _p$4 = "unexpected channel metadata kind";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_tmp$4, _p$4]);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
  }
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_version_for_channel.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "version"), _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "channel")]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "hosted"), false);
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$4)) {
    const _tmp$3 = v_fail.val;
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exit.val, "invalid");
    const _p$5 = "repository-local channel metadata must not claim hosting";
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_tmp$4, _p$5]);
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
  }
  const _tmp$3 = v_sha.val;
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "release_identity_sha256");
  const _p$5 = "release identity digest";
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_tmp$4, _p$5]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$5 = v_sha.val;
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "update_manifest_sha256");
  const _p$6 = "update manifest digest";
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$5, [_tmp$6, _p$6]);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  const _tmp$7 = v_object.val;
  const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "compatibility");
  const _p$7 = "compatibility";
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$7, [_tmp$8, _p$7]);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "artifacts")]);
  let _tmp$9;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _tmp$9 = _ok._0;
  } else {
    return _bind$7;
  }
  const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$9);
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$8, () => {
    const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "artifacts"), "length"), 0);
    return _p$9;
  }))) {
    const _tmp$10 = v_fail.val;
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exit.val, "invalid");
    const _p$9 = "channel artifacts must be non-empty";
    const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$10, [_tmp$11, _p$9]);
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      _ok._0;
    } else {
      return _bind$8;
    }
  }
  const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "artifacts"), "entries", []);
  let _tmp$10;
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _tmp$10 = _ok._0;
  } else {
    return _bind$8;
  }
  const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_tmp$10);
  const _bind$10 = _bind$9.len;
  const _bind$11 = _bind$9.buf;
  let _tmp$11 = 0;
  while (true) {
    const _ = _tmp$11;
    if (_ < _bind$10) {
      const item_7610 = _bind$11[_];
      const v_index = _M0FP36vectie14moondesk_2dweb6bridge3get(item_7610, "0");
      const v_artifact = _M0FP36vectie14moondesk_2dweb6bridge3get(item_7610, "1");
      const _tmp$12 = v_object.val;
      const _p$9 = `artifacts[${_M0FP36vectie14moondesk_2dweb6bridge4text(v_index)}]`;
      const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$12, [v_artifact, _p$9]);
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        _ok._0;
      } else {
        return _bind$12;
      }
      const _tmp$13 = v_portable.val;
      const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_artifact, "path");
      const _p$10 = `artifacts[${_M0FP36vectie14moondesk_2dweb6bridge4text(v_index)}].path`;
      const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$13, [_tmp$14, _p$10]);
      if (_bind$13.$tag === 1) {
        const _ok = _bind$13;
        _ok._0;
      } else {
        return _bind$13;
      }
      const _tmp$15 = v_sha.val;
      const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_artifact, "sha256");
      const _p$11 = `artifacts[${_M0FP36vectie14moondesk_2dweb6bridge4text(v_index)}].sha256`;
      const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$15, [_tmp$16, _p$11]);
      if (_bind$14.$tag === 1) {
        const _ok = _bind$14;
        _ok._0;
      } else {
        return _bind$14;
      }
      _tmp$11 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6global("console");
  const _p$9 = `channel metadata verified: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "channel"))} ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "version"))}`;
  const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$12, "log", [_p$9]);
  if (_bind$12.$tag === 1) {
    const _ok = _bind$12;
    _ok._0;
  } else {
    return _bind$12;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS863(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._7;
        const _cont = _State_1._6;
        const v_input = _State_1._5;
        const v_key = _State_1._4;
        const v_args = _State_1._3;
        const v_write_fresh = _State_1._2;
        const bindings = _State_1._1;
        const _cont_param = _State_1._0;
        const _p$2 = "moondesk-update-signature.v1";
        const _tmp$3 = { _0: "kind", _1: _p$2 };
        const _p$3 = "Ed25519";
        const _tmp$4 = { _0: "algorithm", _1: _p$3 };
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path"), "basename", [v_input]);
        let _tmp$5;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$5 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$6 = { _0: "payload", _1: _tmp$5 };
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "createHash");
        const _p$4 = "sha256";
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$7, [_p$4]);
        let _tmp$8;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$8 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "update", [_cont_param]);
        let _tmp$9;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$9 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$10 = _tmp$9;
        const _p$5 = "hex";
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "digest", [_p$5]);
        let _tmp$11;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$11 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$12 = { _0: "payload_sha256", _1: _tmp$11 };
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "sign"), [_M0FP36vectie14moondesk_2dweb6bridge11null__value, _cont_param, v_key.val]);
        let _tmp$13;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$13 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$14 = _tmp$13;
        const _p$6 = "base64";
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$14, "toString", [_p$6]);
        let _tmp$15;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$15 = _ok._0;
        } else {
          return _bind$8;
        }
        const v_envelope = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$6, _tmp$12, { _0: "signature_base64", _1: _tmp$15 }], 5));
        const _tmp$16 = v_write_fresh.val;
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path"), "resolve", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(3))]);
        let _tmp$17;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$17 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$18 = _tmp$17;
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_envelope, _M0FP36vectie14moondesk_2dweb6bridge11null__value, 2]);
        let _tmp$19;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$19 = _ok._0;
        } else {
          return _bind$10;
        }
        const _p$7 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$19)}\n`;
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$16, [_tmp$18, _p$7]);
        let _tmp$20;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$20 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$20, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$13 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS863(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS6628State__0(_cont_param$2));
            let _tmp$21;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$21 = _ok._0;
            } else {
              const _err$2 = _bind$13;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$22 = _tmp$21;
            if (_tmp$22.$tag === 1) {
              const _Some = _tmp$22;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$21;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$21 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$22 = _tmp$21;
        if (_tmp$22.$tag === 1) {
          const _Some = _tmp$22;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS6628State__0(_payload);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _arg = _State_2._9;
        const _err_cont$2 = _State_2._8;
        const _cont$2 = _State_2._7;
        const v_key$2 = _State_2._6;
        const v_args$2 = _State_2._5;
        const v_write_fresh$2 = _State_2._4;
        const v_fail = _State_2._3;
        const v_exit = _State_2._2;
        const bindings$2 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_arg, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "key", _1: _cont_param$2 }, { _0: "passphrase", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("process"), "env"), "MOONDESK_UPDATE_PRIVATE_KEY_PASSPHRASE") }], 2))]);
        let _tmp$23;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$23 = _ok._0;
        } else {
          return _bind$13;
        }
        v_key$2.val = _tmp$23;
        const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_key$2.val, "asymmetricKeyType");
        const _p$8 = "ed25519";
        const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$24, _p$8);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$9)) {
          const _tmp$25 = v_fail.val;
          const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exit.val, "invalid");
          const _p$10 = "update signing key must be Ed25519";
          const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$25, [_tmp$26, _p$10]);
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _ok._0;
          } else {
            return _bind$14;
          }
        }
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "path"), "resolve", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_args$2, _M0FP36vectie14moondesk_2dweb6bridge4text(1))]);
        let v_input$2;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          v_input$2 = _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "readFile"), [v_input$2]);
        let _tmp$25;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$25 = _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$25, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$17 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS863(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS6628State__1(_cont_param$3, bindings$2, v_write_fresh$2, v_args$2, v_key$2, v_input$2, _cont$2, _err_cont$2));
            let _tmp$26;
            if (_bind$17.$tag === 1) {
              const _ok = _bind$17;
              _tmp$26 = _ok._0;
            } else {
              const _err$2 = _bind$17;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$27 = _tmp$26;
            if (_tmp$27.$tag === 1) {
              const _Some = _tmp$27;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$26;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$26 = _ok._0;
        } else {
          return _bind$16;
        }
        const _tmp$27 = _tmp$26;
        if (_tmp$27.$tag === 1) {
          const _Some = _tmp$27;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS6628State__1(_payload, bindings$2, v_write_fresh$2, v_args$2, v_key$2, v_input$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS864(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const v_temporaries = _State_1._3;
        const v_updates_path = _State_1._2;
        const bindings = _State_1._1;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "rename"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_temporaries, _M0FP36vectie14moondesk_2dweb6bridge4text(1)), v_updates_path]);
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$5 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS864(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7208State__0(_cont_param));
            let _bind$6;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _bind$6 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L$2;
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
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7208State__0(_payload);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._6;
        const _cont$2 = _State_2._5;
        const v_temporaries$2 = _State_2._4;
        const v_updates_path$2 = _State_2._3;
        const v_manifest_path = _State_2._2;
        const bindings$2 = _State_2._1;
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "rename"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_temporaries$2, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), v_manifest_path]);
        let _tmp$6;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$6 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$6, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS864(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7208State__1(_cont_param, bindings$2, v_updates_path$2, v_temporaries$2, _cont$2, _err_cont$2));
            let _bind$8;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _bind$8 = _ok._0;
            } else {
              const _err$2 = _bind$7;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$8 === undefined) {
              return;
            } else {
              const _Some = _bind$8;
              const _payload = _Some;
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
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
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7208State__1(_payload, bindings$2, v_updates_path$2, v_temporaries$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 3: {
        const _$42$for_3 = _state$2;
        const _err_cont$3 = _$42$for_3._8;
        const _cont$3 = _$42$for_3._7;
        const _bind$7 = _$42$for_3._6;
        const _bind$8 = _$42$for_3._5;
        const v_temporaries$3 = _$42$for_3._4;
        const v_updates_path$3 = _$42$for_3._3;
        const v_manifest_path$2 = _$42$for_3._2;
        const bindings$3 = _$42$for_3._1;
        const _ = _$42$for_3._0;
        if (_ < _bind$8) {
          const item_11484 = _bind$7[_];
          const v_file = _M0FP36vectie14moondesk_2dweb6bridge3get(item_11484, "0");
          const v_value = _M0FP36vectie14moondesk_2dweb6bridge3get(item_11484, "1");
          const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "writeFile");
          const _p$2 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_file)}.phase9-new`;
          const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_value, _M0FP36vectie14moondesk_2dweb6bridge11null__value, 2]);
          let _tmp$10;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$10 = _ok._0;
          } else {
            return _bind$9;
          }
          const _p$3 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$10)}\n`;
          const _p$4 = "wx";
          const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$9, [_p$2, _p$3, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "flag", _1: _p$4 }], 1))]);
          let _tmp$11;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$11 = _ok._0;
          } else {
            return _bind$10;
          }
          const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$11, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$12 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS864(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7208State__4(_cont_param, bindings$3, v_manifest_path$2, v_updates_path$3, v_temporaries$3, _, _bind$8, _bind$7, _cont$3, _err_cont$3));
              let _bind$13;
              if (_bind$12.$tag === 1) {
                const _ok = _bind$12;
                _bind$13 = _ok._0;
              } else {
                const _err$2 = _bind$12;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$13 === undefined) {
                return;
              } else {
                const _Some = _bind$13;
                const _payload = _Some;
                _cont$3(_payload);
                return;
              }
            }
            _err_cont$3(_err);
          }, _err_cont$3);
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
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7208State__4(_payload, bindings$3, v_manifest_path$2, v_updates_path$3, v_temporaries$3, _, _bind$8, _bind$7, _cont$3, _err_cont$3);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7208State__2(undefined, bindings$3, v_manifest_path$2, v_updates_path$3, v_temporaries$3, _cont$3, _err_cont$3);
          continue _L;
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._9;
        const _cont$4 = _State_4._8;
        const _bind$9 = _State_4._7;
        const _bind$10 = _State_4._6;
        const _$2 = _State_4._5;
        const v_temporaries$4 = _State_4._4;
        const v_updates_path$4 = _State_4._3;
        const v_manifest_path$3 = _State_4._2;
        const bindings$4 = _State_4._1;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7209_2afor__3(_$2 + 1 | 0, bindings$4, v_manifest_path$3, v_updates_path$4, v_temporaries$4, _bind$10, _bind$9, _cont$4, _err_cont$4);
        continue _L;
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._8;
        const _cont$5 = _State_5._7;
        const v_temporaries$5 = _State_5._6;
        const v_final_updates = _State_5._5;
        const v_final_manifest = _State_5._4;
        const v_updates_path$5 = _State_5._3;
        const v_manifest_path$4 = _State_5._2;
        const bindings$5 = _State_5._1;
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge4list([v_manifest_path$4, v_final_manifest]), _M0FP36vectie14moondesk_2dweb6bridge4list([v_updates_path$5, v_final_updates])]));
        const _bind$12 = _bind$11.len;
        const _bind$13 = _bind$11.buf;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7209_2afor__3(0, bindings$5, v_manifest_path$4, v_updates_path$5, v_temporaries$5, _bind$12, _bind$13, _cont$5, _err_cont$5);
        continue _L;
      }
      case 6: {
        const _$42$for_6 = _state$2;
        const _err_cont$6 = _$42$for_6._10;
        const _cont$6 = _$42$for_6._9;
        const _bind$14 = _$42$for_6._8;
        const _bind$15 = _$42$for_6._7;
        const v_temporaries$6 = _$42$for_6._6;
        const v_final_updates$2 = _$42$for_6._5;
        const v_final_manifest$2 = _$42$for_6._4;
        const v_updates_path$6 = _$42$for_6._3;
        const v_manifest_path$5 = _$42$for_6._2;
        const bindings$6 = _$42$for_6._1;
        const _$3 = _$42$for_6._0;
        if (_$3 < _bind$15) {
          const item_11405 = _bind$14[_$3];
          const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "rm"), [item_11405, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "force", _1: true }], 1))]);
          let _tmp$9;
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _tmp$9 = _ok._0;
          } else {
            return _bind$16;
          }
          const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$9, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$18 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS864(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7208State__7(_cont_param, bindings$6, v_manifest_path$5, v_updates_path$6, v_final_manifest$2, v_final_updates$2, v_temporaries$6, _$3, _bind$15, _bind$14, _cont$6, _err_cont$6));
              let _bind$19;
              if (_bind$18.$tag === 1) {
                const _ok = _bind$18;
                _bind$19 = _ok._0;
              } else {
                const _err$2 = _bind$18;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$19 === undefined) {
                return;
              } else {
                const _Some = _bind$19;
                const _payload = _Some;
                _cont$6(_payload);
                return;
              }
            }
            _err_cont$6(_err);
          }, _err_cont$6);
          let _tmp$10;
          if (_bind$17.$tag === 1) {
            const _ok = _bind$17;
            _tmp$10 = _ok._0;
          } else {
            return _bind$17;
          }
          const _tmp$11 = _tmp$10;
          if (_tmp$11.$tag === 1) {
            const _Some = _tmp$11;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7208State__7(_payload, bindings$6, v_manifest_path$5, v_updates_path$6, v_final_manifest$2, v_final_updates$2, v_temporaries$6, _$3, _bind$15, _bind$14, _cont$6, _err_cont$6);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7208State__5(undefined, bindings$6, v_manifest_path$5, v_updates_path$6, v_final_manifest$2, v_final_updates$2, v_temporaries$6, _cont$6, _err_cont$6);
          continue _L;
        }
      }
      default: {
        const _State_7 = _state$2;
        const _err_cont$7 = _State_7._11;
        const _cont$7 = _State_7._10;
        const _bind$16 = _State_7._9;
        const _bind$17 = _State_7._8;
        const _$4 = _State_7._7;
        const v_temporaries$7 = _State_7._6;
        const v_final_updates$3 = _State_7._5;
        const v_final_manifest$3 = _State_7._4;
        const v_updates_path$7 = _State_7._3;
        const v_manifest_path$6 = _State_7._2;
        const bindings$7 = _State_7._1;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7209_2afor__6(_$4 + 1 | 0, bindings$7, v_manifest_path$6, v_updates_path$7, v_final_manifest$3, v_final_updates$3, v_temporaries$7, _bind$17, _bind$16, _cont$7, _err_cont$7);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS865(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_release_root = _State_0._3;
        const v_run = _State_0._2;
        const bindings = _State_0._1;
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path");
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path");
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "fileURLToPath"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "meta"), "url")]);
        let _tmp$5;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$5 = _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "dirname", [_tmp$5]);
        let _tmp$6;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$6 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$7 = _tmp$6;
        const _p$2 = "verify_release.mjs";
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "resolve", [_tmp$7, _p$2]);
        let v_verifier;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          v_verifier = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$8 = v_run.val;
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("process"), "execPath");
        const _p$3 = "--write-checksums";
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge4list([v_verifier, _p$3, v_release_root]);
        const _p$4 = "final checksum generation";
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$8, [_tmp$9, _tmp$10, _p$4]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$11 = v_run.val;
        const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("process"), "execPath");
        const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge4list([v_verifier, v_release_root]);
        const _p$5 = "final release verification";
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$11, [_tmp$12, _tmp$13, _p$5]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._6;
        const _cont = _State_1._5;
        const outcome = _State_1._4;
        const v_release_root$2 = _State_1._3;
        const v_run$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        if (outcome.$tag === 1) {
        } else {
          const _Err = outcome;
          const _cause = _Err._0;
          _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
        }
        const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "rm");
        const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "path");
        const _p$6 = "SHA256SUMS";
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$15, "join", [v_release_root$2, _p$6]);
        let _tmp$16;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$16 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$14, [_tmp$16, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "force", _1: true }], 1))]);
        let _tmp$17;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$17 = _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$17, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$11 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS865(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__0(_cont_param, bindings$2, v_run$2, v_release_root$2));
            let _tmp$18;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _tmp$18 = _ok._0;
            } else {
              const _err$2 = _bind$11;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$19 = _tmp$18;
            if (_tmp$19.$tag === 1) {
              const _Some = _tmp$19;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$18;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$18 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$19 = _tmp$18;
        if (_tmp$19.$tag === 1) {
          const _Some = _tmp$19;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__0(_payload, bindings$2, v_run$2, v_release_root$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _$42$for_2 = _state$2;
        const _err_cont$2 = _$42$for_2._8;
        const _cont$2 = _$42$for_2._7;
        const _bind$11 = _$42$for_2._6;
        const _bind$12 = _$42$for_2._5;
        const outcome$2 = _$42$for_2._4;
        const v_release_root$3 = _$42$for_2._3;
        const v_run$3 = _$42$for_2._2;
        const bindings$3 = _$42$for_2._1;
        const _ = _$42$for_2._0;
        if (_ < _bind$12) {
          const item_11777 = _bind$11[_];
          const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "rm"), [item_11777, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "force", _1: true }], 1))]);
          let _tmp$20;
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _tmp$20 = _ok._0;
          } else {
            return _bind$13;
          }
          const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$20, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$15 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS865(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__3(_cont_param, bindings$3, v_run$3, v_release_root$3, outcome$2, _, _bind$12, _bind$11, _cont$2, _err_cont$2));
              let _tmp$21;
              if (_bind$15.$tag === 1) {
                const _ok = _bind$15;
                _tmp$21 = _ok._0;
              } else {
                const _err$2 = _bind$15;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$22 = _tmp$21;
              if (_tmp$22.$tag === 1) {
                const _Some = _tmp$22;
                const _payload = _Some._0;
                _cont$2(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$2(_err);
          }, _err_cont$2);
          let _tmp$21;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _tmp$21 = _ok._0;
          } else {
            return _bind$14;
          }
          const _tmp$22 = _tmp$21;
          if (_tmp$22.$tag === 1) {
            const _Some = _tmp$22;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__3(_payload, bindings$3, v_run$3, v_release_root$3, outcome$2, _, _bind$12, _bind$11, _cont$2, _err_cont$2);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__1(undefined, bindings$3, v_run$3, v_release_root$3, outcome$2, _cont$2, _err_cont$2);
          continue _L;
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._9;
        const _cont$3 = _State_3._8;
        const _bind$13 = _State_3._7;
        const _bind$14 = _State_3._6;
        const _$2 = _State_3._5;
        const outcome$3 = _State_3._4;
        const v_release_root$4 = _State_3._3;
        const v_run$4 = _State_3._2;
        const bindings$4 = _State_3._1;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7119_2afor__2(_$2 + 1 | 0, bindings$4, v_run$4, v_release_root$4, outcome$3, _bind$14, _bind$13, _cont$3, _err_cont$3);
        continue _L;
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._6;
        const _cont$4 = _State_4._5;
        const v_temporaries = _State_4._4;
        const v_release_root$5 = _State_4._3;
        const v_run$5 = _State_4._2;
        const bindings$5 = _State_4._1;
        const _cont_param = _State_4._0;
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_temporaries);
        const _bind$16 = _bind$15.len;
        const _bind$17 = _bind$15.buf;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7119_2afor__2(0, bindings$5, v_run$5, v_release_root$5, _cont_param, _bind$16, _bind$17, _cont$4, _err_cont$4);
        continue _L;
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._15;
        const _cont$5 = _State_5._14;
        const v_runtime_sha = _State_5._13;
        const v_archive_sha = _State_5._12;
        const v_runtime_path = _State_5._11;
        const v_updates = _State_5._10;
        const v_manifest = _State_5._9;
        const v_updates_path = _State_5._8;
        const v_manifest_path = _State_5._7;
        const v_dmg = _State_5._6;
        const v_archive = _State_5._5;
        const v_app = _State_5._4;
        const v_release_root$6 = _State_5._3;
        const v_run$6 = _State_5._2;
        const bindings$6 = _State_5._1;
        const _cont_param$2 = _State_5._0;
        const object_10732 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_10732, v_manifest]);
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "path"), "basename", [v_app]);
        let _tmp$20;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$20 = _ok._0;
        } else {
          return _bind$18;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_10732, "app", _tmp$20);
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "path"), "basename", [v_app]);
        let _tmp$21;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$21 = _ok._0;
        } else {
          return _bind$19;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_10732, "app_name", _tmp$21);
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "path"), "basename", [v_archive]);
        let _tmp$22;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$22 = _ok._0;
        } else {
          return _bind$20;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_10732, "archive", _tmp$22);
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_10732, "archive_sha256", v_archive_sha);
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_10732, "runtime_manifest_sha256", v_runtime_sha);
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "path"), "basename", [v_dmg]);
        let _tmp$23;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$23 = _ok._0;
        } else {
          return _bind$21;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_10732, "dmg", _tmp$23);
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_10732, "dmg_created", true);
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_10732, "dmg_sha256", _cont_param$2);
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_10732, "signed", true);
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_10732, "notary_profile_supplied", true);
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_10732, "notarized", true);
        const _p$7 = "dmg";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_10732, "installer", _p$7);
        const object_11069 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_11069, v_updates]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_11069, "notarized", true);
        const _p$8 = "zip";
        const _tmp$24 = { _0: "kind", _1: _p$8 };
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "path"), "basename", [v_archive]);
        let _tmp$25;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$25 = _ok._0;
        } else {
          return _bind$22;
        }
        const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$24, { _0: "path", _1: _tmp$25 }, { _0: "sha256", _1: v_archive_sha }], 3));
        const _p$9 = "dmg";
        const _tmp$27 = { _0: "kind", _1: _p$9 };
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "path"), "basename", [v_dmg]);
        let _tmp$28;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$28 = _ok._0;
        } else {
          return _bind$23;
        }
        const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$27, { _0: "path", _1: _tmp$28 }, { _0: "sha256", _1: _cont_param$2 }], 3));
        const _p$10 = "runtime-manifest";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_11069, "artifacts", _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$26, _tmp$29, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "kind", _1: _p$10 }, { _0: "path", _1: v_runtime_path }, { _0: "sha256", _1: v_runtime_sha }], 3))]));
        const _p$11 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_manifest_path)}.phase9-new`;
        const _p$12 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_updates_path)}.phase9-new`;
        const v_temporaries$2 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$11, _p$12]);
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$6, _err_cont$6) => {
          const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_temporaries$2);
          const _bind$26 = _bind$25.len;
          const _bind$27 = _bind$25.buf;
          return _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS864(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7209_2afor__6(0, bindings$6, v_manifest_path, v_updates_path, object_10732, object_11069, v_temporaries$2, _bind$26, _bind$27, _cont$6, _err_cont$6));
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$25 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS865(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__4(_cont_param$3, bindings$6, v_run$6, v_release_root$6, v_temporaries$2, _cont$5, _err_cont$5));
            let _tmp$30;
            if (_bind$25.$tag === 1) {
              const _ok = _bind$25;
              _tmp$30 = _ok._0;
            } else {
              const _err$2 = _bind$25;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$31 = _tmp$30;
            if (_tmp$31.$tag === 1) {
              const _Some = _tmp$31;
              const _payload = _Some._0;
              _cont$5(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
        let _bind$25;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _bind$25 = _ok._0;
        } else {
          return _bind$24;
        }
        if (_bind$25 === undefined) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$25;
          const _payload = _Some;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__4(_payload, bindings$6, v_run$6, v_release_root$6, v_temporaries$2, _cont$5, _err_cont$5);
          continue _L;
        }
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._15;
        const _cont$6 = _State_6._14;
        const v_archive_sha$2 = _State_6._13;
        const v_runtime_path$2 = _State_6._12;
        const v_updates$2 = _State_6._11;
        const v_manifest$2 = _State_6._10;
        const v_updates_path$2 = _State_6._9;
        const v_manifest_path$2 = _State_6._8;
        const v_dmg$2 = _State_6._7;
        const v_archive$2 = _State_6._6;
        const v_app$2 = _State_6._5;
        const v_release_root$7 = _State_6._4;
        const v_run$7 = _State_6._3;
        const v_digest = _State_6._2;
        const bindings$7 = _State_6._1;
        const _cont_param$3 = _State_6._0;
        const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_digest.val, [v_dmg$2]);
        let _tmp$30;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _tmp$30 = _ok._0;
        } else {
          return _bind$26;
        }
        const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$30, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$28 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS865(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__5(_cont_param$4, bindings$7, v_run$7, v_release_root$7, v_app$2, v_archive$2, v_dmg$2, v_manifest_path$2, v_updates_path$2, v_manifest$2, v_updates$2, v_runtime_path$2, v_archive_sha$2, _cont_param$3, _cont$6, _err_cont$6));
            let _tmp$31;
            if (_bind$28.$tag === 1) {
              const _ok = _bind$28;
              _tmp$31 = _ok._0;
            } else {
              const _err$2 = _bind$28;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$32 = _tmp$31;
            if (_tmp$32.$tag === 1) {
              const _Some = _tmp$32;
              const _payload = _Some._0;
              _cont$6(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$6(_err);
        }, _err_cont$6);
        let _tmp$31;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _tmp$31 = _ok._0;
        } else {
          return _bind$27;
        }
        const _tmp$32 = _tmp$31;
        if (_tmp$32.$tag === 1) {
          const _Some = _tmp$32;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__5(_payload, bindings$7, v_run$7, v_release_root$7, v_app$2, v_archive$2, v_dmg$2, v_manifest_path$2, v_updates_path$2, v_manifest$2, v_updates$2, v_runtime_path$2, v_archive_sha$2, _cont_param$3, _cont$6, _err_cont$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 7: {
        const _State_7 = _state$2;
        const _err_cont$7 = _State_7._14;
        const _cont$7 = _State_7._13;
        const v_runtime_path$3 = _State_7._12;
        const v_updates$3 = _State_7._11;
        const v_manifest$3 = _State_7._10;
        const v_updates_path$3 = _State_7._9;
        const v_manifest_path$3 = _State_7._8;
        const v_dmg$3 = _State_7._7;
        const v_archive$3 = _State_7._6;
        const v_app$3 = _State_7._5;
        const v_release_root$8 = _State_7._4;
        const v_run$8 = _State_7._3;
        const v_digest$2 = _State_7._2;
        const bindings$8 = _State_7._1;
        const _cont_param$4 = _State_7._0;
        const _tmp$33 = v_digest$2.val;
        const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "path"), "join", [v_release_root$8, v_runtime_path$3]);
        let _tmp$34;
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _tmp$34 = _ok._0;
        } else {
          return _bind$28;
        }
        const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$33, [_tmp$34]);
        let _tmp$35;
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _tmp$35 = _ok._0;
        } else {
          return _bind$29;
        }
        const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$35, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$31 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS865(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__6(_cont_param$5, bindings$8, v_digest$2, v_run$8, v_release_root$8, v_app$3, v_archive$3, v_dmg$3, v_manifest_path$3, v_updates_path$3, v_manifest$3, v_updates$3, v_runtime_path$3, _cont_param$4, _cont$7, _err_cont$7));
            let _tmp$36;
            if (_bind$31.$tag === 1) {
              const _ok = _bind$31;
              _tmp$36 = _ok._0;
            } else {
              const _err$2 = _bind$31;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$37 = _tmp$36;
            if (_tmp$37.$tag === 1) {
              const _Some = _tmp$37;
              const _payload = _Some._0;
              _cont$7(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$7(_err);
        }, _err_cont$7);
        let _tmp$36;
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _tmp$36 = _ok._0;
        } else {
          return _bind$30;
        }
        const _tmp$37 = _tmp$36;
        if (_tmp$37.$tag === 1) {
          const _Some = _tmp$37;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__6(_payload, bindings$8, v_digest$2, v_run$8, v_release_root$8, v_app$3, v_archive$3, v_dmg$3, v_manifest_path$3, v_updates_path$3, v_manifest$3, v_updates$3, v_runtime_path$3, _cont_param$4, _cont$7, _err_cont$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 8: {
        const _State_8 = _state$2;
        const _err_cont$8 = _State_8._13;
        const _cont$8 = _State_8._12;
        const v_manifest$4 = _State_8._11;
        const v_updates_path$4 = _State_8._10;
        const v_manifest_path$4 = _State_8._9;
        const v_dmg$4 = _State_8._8;
        const v_archive$4 = _State_8._7;
        const v_app$4 = _State_8._6;
        const v_release_root$9 = _State_8._5;
        const v_run$9 = _State_8._4;
        const v_digest$3 = _State_8._3;
        const v_portable = _State_8._2;
        const bindings$9 = _State_8._1;
        const _cont_param$5 = _State_8._0;
        const _tmp$38 = v_portable.val;
        const _tmp$39 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_manifest$4, "runtime_manifest");
        const _p$13 = "manifest.runtime_manifest";
        const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$38, [_tmp$39, _p$13]);
        let v_runtime_path$4;
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          v_runtime_path$4 = _ok._0;
        } else {
          return _bind$31;
        }
        const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_digest$3.val, [v_archive$4]);
        let _tmp$40;
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _tmp$40 = _ok._0;
        } else {
          return _bind$32;
        }
        const _bind$33 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$40, (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$34 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS865(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__7(_cont_param$6, bindings$9, v_digest$3, v_run$9, v_release_root$9, v_app$4, v_archive$4, v_dmg$4, v_manifest_path$4, v_updates_path$4, v_manifest$4, _cont_param$5, v_runtime_path$4, _cont$8, _err_cont$8));
            let _tmp$41;
            if (_bind$34.$tag === 1) {
              const _ok = _bind$34;
              _tmp$41 = _ok._0;
            } else {
              const _err$2 = _bind$34;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$42 = _tmp$41;
            if (_tmp$42.$tag === 1) {
              const _Some = _tmp$42;
              const _payload = _Some._0;
              _cont$8(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$8(_err);
        }, _err_cont$8);
        let _tmp$41;
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          _tmp$41 = _ok._0;
        } else {
          return _bind$33;
        }
        const _tmp$42 = _tmp$41;
        if (_tmp$42.$tag === 1) {
          const _Some = _tmp$42;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__7(_payload, bindings$9, v_digest$3, v_run$9, v_release_root$9, v_app$4, v_archive$4, v_dmg$4, v_manifest_path$4, v_updates_path$4, v_manifest$4, _cont_param$5, v_runtime_path$4, _cont$8, _err_cont$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_9 = _state$2;
        const _err_cont$9 = _State_9._13;
        const _cont$9 = _State_9._12;
        const v_updates_path$5 = _State_9._11;
        const v_manifest_path$5 = _State_9._10;
        const v_dmg$5 = _State_9._9;
        const v_archive$5 = _State_9._8;
        const v_app$5 = _State_9._7;
        const v_release_root$10 = _State_9._6;
        const v_run$10 = _State_9._5;
        const v_digest$4 = _State_9._4;
        const v_json_file = _State_9._3;
        const v_portable$2 = _State_9._2;
        const bindings$10 = _State_9._1;
        const _cont_param$6 = _State_9._0;
        const _bind$34 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_json_file.val, [v_updates_path$5]);
        let _tmp$43;
        if (_bind$34.$tag === 1) {
          const _ok = _bind$34;
          _tmp$43 = _ok._0;
        } else {
          return _bind$34;
        }
        const _bind$35 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$43, (_cont_param$7) => {
          let _err;
          _L$2: {
            const _bind$36 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS865(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__8(_cont_param$7, bindings$10, v_portable$2, v_digest$4, v_run$10, v_release_root$10, v_app$5, v_archive$5, v_dmg$5, v_manifest_path$5, v_updates_path$5, _cont_param$6, _cont$9, _err_cont$9));
            let _tmp$44;
            if (_bind$36.$tag === 1) {
              const _ok = _bind$36;
              _tmp$44 = _ok._0;
            } else {
              const _err$2 = _bind$36;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$45 = _tmp$44;
            if (_tmp$45.$tag === 1) {
              const _Some = _tmp$45;
              const _payload = _Some._0;
              _cont$9(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$9(_err);
        }, _err_cont$9);
        let _tmp$44;
        if (_bind$35.$tag === 1) {
          const _ok = _bind$35;
          _tmp$44 = _ok._0;
        } else {
          return _bind$35;
        }
        const _tmp$45 = _tmp$44;
        if (_tmp$45.$tag === 1) {
          const _Some = _tmp$45;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__8(_payload, bindings$10, v_portable$2, v_digest$4, v_run$10, v_release_root$10, v_app$5, v_archive$5, v_dmg$5, v_manifest_path$5, v_updates_path$5, _cont_param$6, _cont$9, _err_cont$9);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS866(_state) {
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS867(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const outcome = _State_0._1;
        if (outcome.$tag === 1) {
        } else {
          const _Err = outcome;
          const _cause = _Err._0;
          _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
        }
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("console");
        const _p$2 = "credentialed artifacts and existing release manifests finalized";
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "log", [_p$2]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._4;
        const _cont = _State_1._3;
        const v_upload_archive = _State_1._2;
        const bindings = _State_1._1;
        const _cont_param = _State_1._0;
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "rm"), [v_upload_archive, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "force", _1: true }], 1))]);
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$4, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$6 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS9978State__0(_cont_param$2, _cont_param));
            let _tmp$5;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$6;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$5;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$5 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS9978State__0(_payload, _cont_param);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._11;
        const _cont$2 = _State_2._10;
        const v_plan = _State_2._9;
        const v_upload_archive$2 = _State_2._8;
        const v_release_root = _State_2._7;
        const v_dmg = _State_2._6;
        const v_archive = _State_2._5;
        const v_app = _State_2._4;
        const v_reconcile_release = _State_2._3;
        const v_run = _State_2._2;
        const bindings$2 = _State_2._1;
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$3, _err_cont$3) => {
          const _p$3 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
          const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_plan, "slice", [0, _p$3]);
          let _tmp$7;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$7 = _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_tmp$7);
          const _bind$9 = _bind$8.len;
          const _bind$10 = _bind$8.buf;
          let _tmp$8 = 0;
          while (true) {
            const _ = _tmp$8;
            if (_ < _bind$9) {
              const item_13436 = _bind$10[_];
              const v_command = _M0FP36vectie14moondesk_2dweb6bridge3get(item_13436, "0");
              const v_command_args = _M0FP36vectie14moondesk_2dweb6bridge3get(item_13436, "1");
              const v_label = _M0FP36vectie14moondesk_2dweb6bridge3get(item_13436, "2");
              const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_run.val, [v_command, v_command_args, v_label]);
              if (_bind$11.$tag === 1) {
                const _ok = _bind$11;
                _ok._0;
              } else {
                return _bind$11;
              }
              _tmp$8 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_reconcile_release.val, [v_release_root, v_app, v_archive, v_dmg]);
          let _tmp$9;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _tmp$9 = _ok._0;
          } else {
            return _bind$11;
          }
          const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$9, (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$13 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS866(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS10048State__0(_cont_param$2));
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
            return _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS866(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS10048State__0(_payload));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS9978State__1(_cont_param$2, bindings$2, v_upload_archive$2, _cont$2, _err_cont$2));
            let _tmp$7;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$7 = _ok._0;
            } else {
              const _err$2 = _bind$7;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$8 = _tmp$7;
            if (_tmp$8.$tag === 1) {
              const _Some = _tmp$8;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _bind$7;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _bind$7 = _ok._0;
        } else {
          return _bind$6;
        }
        if (_bind$7 === undefined) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$7;
          const _payload = _Some;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS9978State__1(_payload, bindings$2, v_upload_archive$2, _cont$2, _err_cont$2);
          continue _L;
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._11;
        const _cont$3 = _State_3._10;
        const v_plan$2 = _State_3._9;
        const v_upload_archive$3 = _State_3._8;
        const v_release_root$2 = _State_3._7;
        const v_dmg$2 = _State_3._6;
        const v_archive$2 = _State_3._5;
        const v_app$2 = _State_3._4;
        const v_reconcile_release$2 = _State_3._3;
        const v_run$2 = _State_3._2;
        const bindings$3 = _State_3._1;
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "rm"), [v_dmg$2, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "force", _1: true }], 1))]);
        let _tmp$7;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$7 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$7, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$10 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS9978State__2(_cont_param$2, bindings$3, v_run$2, v_reconcile_release$2, v_app$2, v_archive$2, v_dmg$2, v_release_root$2, v_upload_archive$3, v_plan$2, _cont$3, _err_cont$3));
            let _tmp$8;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _tmp$8 = _ok._0;
            } else {
              const _err$2 = _bind$10;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$9 = _tmp$8;
            if (_tmp$9.$tag === 1) {
              const _Some = _tmp$9;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$8;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$8 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$9 = _tmp$8;
        if (_tmp$9.$tag === 1) {
          const _Some = _tmp$9;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS9978State__2(_payload, bindings$3, v_run$2, v_reconcile_release$2, v_app$2, v_archive$2, v_dmg$2, v_release_root$2, v_upload_archive$3, v_plan$2, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._11;
        const _cont$4 = _State_4._10;
        const v_plan$3 = _State_4._9;
        const v_upload_archive$4 = _State_4._8;
        const v_release_root$3 = _State_4._7;
        const v_dmg$3 = _State_4._6;
        const v_archive$3 = _State_4._5;
        const v_app$3 = _State_4._4;
        const v_reconcile_release$3 = _State_4._3;
        const v_run$3 = _State_4._2;
        const bindings$4 = _State_4._1;
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "rm"), [v_archive$3, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "force", _1: true }], 1))]);
        let _tmp$10;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$10 = _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$10, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$12 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS9978State__3(_cont_param$2, bindings$4, v_run$3, v_reconcile_release$3, v_app$3, v_archive$3, v_dmg$3, v_release_root$3, v_upload_archive$4, v_plan$3, _cont$4, _err_cont$4));
            let _tmp$11;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _tmp$11 = _ok._0;
            } else {
              const _err$2 = _bind$12;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$12 = _tmp$11;
            if (_tmp$12.$tag === 1) {
              const _Some = _tmp$12;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$11;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$11 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$12 = _tmp$11;
        if (_tmp$12.$tag === 1) {
          const _Some = _tmp$12;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS9978State__3(_payload, bindings$4, v_run$3, v_reconcile_release$3, v_app$3, v_archive$3, v_dmg$3, v_release_root$3, v_upload_archive$4, v_plan$3, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS868(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__0(undefined);
        continue _L;
      }
      case 2: {
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__0(undefined);
        continue _L;
      }
      case 3: {
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__0(undefined);
        continue _L;
      }
      case 4: {
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__0(undefined);
        continue _L;
      }
      case 5: {
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__0(undefined);
        continue _L;
      }
      default: {
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__0(undefined);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initialize(bindings) {
  const v_exit = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_fail = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_object = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_string = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_sha = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_portable = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_version_for_channel = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_required_environment = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_json_file = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_digest = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_write_fresh = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_run = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_command_identity = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_command_channel = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_command_validate_channel = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_command_sign_metadata = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_credentialed_command_plan = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_reconcile_release = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_command_credentialed = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_command_plan = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_main = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = (v_code, v_message) => {
    const v_error = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Error"), [v_message]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_error, "exitCode", v_code);
    return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(v_error);
  };
  v_fail.val = _p$2;
  const _p$3 = (v_value, v_label) => {
    const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_value);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$4, () => {
      const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge4kind(v_value);
      const _p$6 = "object";
      const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_p$5, _p$6);
      return _p$7;
    }), () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "isArray", [v_value])))) {
      const _tmp$2 = v_fail.val;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exit.val, "invalid");
      const _p$5 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_label)} must be an object`;
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_tmp$3, _p$5]);
    }
    return v_value;
  };
  v_object.val = _p$3;
  const _p$4 = (v_value, v_label) => {
    const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge4kind(v_value);
    const _p$6 = "string";
    const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_p$5, _p$6);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$7, () => {
      const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_value, "length"), 0);
      return _p$8;
    }))) {
      const _tmp$2 = v_fail.val;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exit.val, "invalid");
      const _p$8 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_label)} must be a non-empty string`;
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_tmp$3, _p$8]);
    }
    return v_value;
  };
  v_string.val = _p$4;
  const _p$5 = (v_value, v_label) => {
    const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge4kind(v_value);
    const _p$7 = "string";
    const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_p$6, _p$7);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$8, () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$9 = "^[0-9a-f]{64}$";
      const _p$10 = "";
      const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$9, _p$10]), "test", [v_value]));
      return _p$11;
    }))) {
      const _tmp$2 = v_fail.val;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exit.val, "invalid");
      const _p$9 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_label)} must be a lowercase SHA-256`;
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_tmp$3, _p$9]);
    }
    return v_value;
  };
  v_sha.val = _p$5;
  const _p$6 = (v_value, v_label) => {
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_string.val, [v_value, v_label]);
    const _p$7 = "\\";
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(v_value, "includes", [_p$7]), () => {
      const _p$8 = "\u0000";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(v_value, "includes", [_p$8]);
    }), () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path"), "posix"), "isAbsolute", [v_value])), () => {
      const _p$8 = "/";
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_value, "split", [_p$8]);
      const _p$9 = (v_part) => {
        const _p$10 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_part);
        return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$10, () => {
          const _p$11 = ".";
          const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_part, _p$11);
          return _p$12;
        }), () => {
          const _p$11 = "..";
          const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_part, _p$11);
          return _p$12;
        });
      };
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "some", [_p$9]);
    }))) {
      const _tmp$2 = v_fail.val;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exit.val, "unsafe");
      const _p$8 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_label)} must be a safe portable path`;
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_tmp$3, _p$8]);
    }
    return v_value;
  };
  v_portable.val = _p$6;
  const _p$7 = (v_version, v_channel) => {
    const _tmp$2 = v_string.val;
    const _p$8 = "version";
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [v_version, _p$8]);
    const _p$9 = "preview";
    const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_channel, _p$9);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$10, () => {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$11 = "^\\d+\\.\\d+\\.\\d+-preview\\.\\d+$";
      const _p$12 = "";
      const _p$13 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$11, _p$12]), "test", [v_version]));
      return _p$13;
    }))) {
      const _tmp$3 = v_fail.val;
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exit.val, "invalid");
      const _p$11 = "preview channel requires MAJOR.MINOR.PATCH-preview.NUMBER";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_tmp$4, _p$11]);
    }
    const _p$11 = "stable";
    const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_channel, _p$11);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$12, () => {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$13 = "^\\d+\\.\\d+\\.\\d+$";
      const _p$14 = "";
      const _p$15 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$13, _p$14]), "test", [v_version]));
      return _p$15;
    }))) {
      const _tmp$3 = v_fail.val;
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exit.val, "invalid");
      const _p$13 = "stable channel requires MAJOR.MINOR.PATCH";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_tmp$4, _p$13]);
    }
    const _p$13 = "preview";
    const _p$14 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_channel, _p$13);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$14, () => {
      const _p$15 = "stable";
      const _p$16 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_channel, _p$15);
      return _p$16;
    }))) {
      const _tmp$3 = v_fail.val;
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exit.val, "invalid");
      const _p$15 = "channel must be stable or preview";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_tmp$4, _p$15]);
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_version_for_channel.val = _p$7;
  const _p$8 = (v_name) => {
    const v_value = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("process"), "env"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_name));
    const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_value);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$9)) {
      const _tmp$2 = v_fail.val;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exit.val, "missing");
      const _p$10 = `protected environment input ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_name)} is required`;
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_tmp$3, _p$10]);
    }
    return v_value;
  };
  v_required_environment.val = _p$8;
  const _p$9 = (v_file) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _arg = v_object.val;
      const _arg$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "readFile");
      const _p$10 = "utf8";
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [v_file, _p$10]);
      let _tmp$3;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$3 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS856(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS2128State__0(_cont_param, bindings, v_file, _arg, _arg$2));
          let _bind$7;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _bind$7 = _ok._0;
          } else {
            const _err$2 = _bind$6;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$7 === undefined) {
            return;
          } else {
            const _Some = _bind$7;
            const _payload = _Some;
            _cont$2(_payload);
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$4;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$4 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$5 = _tmp$4;
      if (_tmp$5.$tag === 1) {
        const _Some = _tmp$5;
        const _payload = _Some._0;
        return _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS856(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS2128State__0(_payload, bindings, v_file, _arg, _arg$2));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS855(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS2088State__0(_cont_param, v_exit, v_fail, v_file));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    if (_bind$4 === undefined) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _Some = _bind$4;
      const _payload = _Some;
      return _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS855(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS2088State__0(_payload, v_exit, v_fail, v_file));
    }
  });
  v_json_file.val = _p$9;
  const _p$10 = (v_file) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "createHash");
    const _p$11 = "sha256";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_p$11]);
    let _arg;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _arg = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "readFile"), [v_file]);
    let _tmp$3;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$3 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS857(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS2458State__0(_cont_param, _arg));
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
    let _tmp$4;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$4 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$5 = _tmp$4;
    if (_tmp$5.$tag === 1) {
      const _Some = _tmp$5;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS857(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS2458State__0(_payload, _arg));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_digest.val = _p$10;
  const _p$11 = (v_file, v_value) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "stat"), [v_file]);
      let _tmp$2;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$2 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$2, (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS859(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS2658State__0(_cont_param, v_exit, v_fail, v_file));
          let _bind$7;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _bind$7 = _ok._0;
          } else {
            const _err$2 = _bind$6;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$7 === undefined) {
            return;
          } else {
            const _Some = _bind$7;
            const _payload = _Some;
            _cont$2(_payload);
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$3;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$3 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$4 = _tmp$3;
      if (_tmp$4.$tag === 1) {
        const _Some = _tmp$4;
        const _payload = _Some._0;
        return _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS859(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS2658State__0(_payload, v_exit, v_fail, v_file));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS858(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS2618State__2(_cont_param, bindings, v_file, v_value, _cont, _err_cont));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    if (_bind$4 === undefined) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _Some = _bind$4;
      const _payload = _Some;
      return _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS858(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS2618State__2(_payload, bindings, v_file, v_value, _cont, _err_cont));
    }
  });
  v_write_fresh.val = _p$11;
  const _p$12 = (v_command, v_args, v_label) => {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "spawnSync");
    const _p$13 = "inherit";
    const v_result = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [v_command, v_args, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "stdio", _1: _p$13 }], 1))]);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_result, "error"))) {
      const _tmp$3 = v_fail.val;
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exit.val, "missing");
      const _p$14 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_label)}: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_result, "error"), "message"))}`;
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_tmp$4, _p$14]);
    }
    const _p$14 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_result, "status"), 0);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$14)) {
      const _tmp$3 = v_fail.val;
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exit.val, "invalid");
      const _p$15 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_label)} exited ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_result, "status"))}`;
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_tmp$4, _p$15]);
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_run.val = _p$12;
  const _p$13 = (v_args) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _p$14 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_args, "length"), 4);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$14, () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(0));
      const _p$15 = "--root";
      const _p$16 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$15);
      return _p$16;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(2));
      const _p$15 = "--source-commit";
      const _p$16 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$15);
      return _p$16;
    }))) {
      const _tmp$2 = v_fail.val;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exit.val, "usage");
      const _p$15 = "identity --root DIR --source-commit COMMIT";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$3, _p$15]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
    }
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path"), "resolve", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(1))]);
    let v_root;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_root = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path");
    const _p$15 = "release-manifest.json";
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "join", [v_root, _p$15]);
    let v_manifest_path;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      v_manifest_path = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_json_file.val, [v_manifest_path]);
    let _tmp$3;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$3 = _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param) => {
      let _err;
      _L: {
        const _bind$7 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS860(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS3208State__4(_cont_param, bindings, v_exit, v_fail, v_string, v_portable, v_version_for_channel, v_json_file, v_digest, v_write_fresh, v_args, v_root, v_manifest_path, _cont, _err_cont));
        let _tmp$4;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$4 = _ok._0;
        } else {
          const _err$2 = _bind$7;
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
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$4 = _ok._0;
    } else {
      return _bind$6;
    }
    const _tmp$5 = _tmp$4;
    if (_tmp$5.$tag === 1) {
      const _Some = _tmp$5;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS860(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS3208State__4(_payload, bindings, v_exit, v_fail, v_string, v_portable, v_version_for_channel, v_json_file, v_digest, v_write_fresh, v_args, v_root, v_manifest_path, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_command_identity.val = _p$13;
  const _p$14 = (v_args) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _p$15 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_args, "length"), 8);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$15, () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(0));
      const _p$16 = "--release-root";
      const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$16);
      return _p$17;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(2));
      const _p$16 = "--channel";
      const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$16);
      return _p$17;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(4));
      const _p$16 = "--targets";
      const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$16);
      return _p$17;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(6));
      const _p$16 = "--out";
      const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$16);
      return _p$17;
    }))) {
      const _tmp$2 = v_fail.val;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exit.val, "usage");
      const _p$16 = "channel --release-root DIR --channel stable|preview --targets FILE --out FILE";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$3, _p$16]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
    }
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path"), "resolve", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(1))]);
    let v_release_root;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_release_root = _ok._0;
    } else {
      return _bind$3;
    }
    const v_channel = _M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(3));
    const _tmp$2 = v_json_file.val;
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path"), "resolve", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(5))]);
    let _tmp$3;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$3 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$3]);
    let _tmp$4;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$4 = _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$4, (_cont_param) => {
      let _err;
      _L: {
        const _bind$7 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS861(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__8(_cont_param, bindings, v_exit, v_fail, v_sha, v_portable, v_version_for_channel, v_json_file, v_digest, v_write_fresh, v_args, v_release_root, v_channel, _cont, _err_cont));
        let _tmp$5;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$5 = _ok._0;
        } else {
          const _err$2 = _bind$7;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$5;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$5 = _ok._0;
    } else {
      return _bind$6;
    }
    const _tmp$6 = _tmp$5;
    if (_tmp$6.$tag === 1) {
      const _Some = _tmp$6;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS861(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS4348State__8(_payload, bindings, v_exit, v_fail, v_sha, v_portable, v_version_for_channel, v_json_file, v_digest, v_write_fresh, v_args, v_release_root, v_channel, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_command_channel.val = _p$14;
  const _p$15 = (v_args) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _p$16 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_args, "length"), 1);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$16)) {
      const _tmp$2 = v_fail.val;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exit.val, "usage");
      const _p$17 = "validate-channel FILE";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$3, _p$17]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
    }
    const _tmp$2 = v_json_file.val;
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path"), "resolve", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(0))]);
    let _tmp$3;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$3 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$3]);
    let _tmp$4;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$4 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$4, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS6428State__0(_cont_param, v_exit, v_fail, v_object, v_sha, v_portable, v_version_for_channel));
        let _tmp$5;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$5 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$5;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$5 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$6 = _tmp$5;
    if (_tmp$6.$tag === 1) {
      const _Some = _tmp$6;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS6428State__0(_payload, v_exit, v_fail, v_object, v_sha, v_portable, v_version_for_channel));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_command_validate_channel.val = _p$15;
  const _p$16 = (v_args) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_key = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_args, "length"), 4);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$17, () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(0));
      const _p$18 = "--input";
      const _p$19 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$18);
      return _p$19;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(2));
      const _p$18 = "--out";
      const _p$19 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$18);
      return _p$19;
    }))) {
      const _tmp$2 = v_fail.val;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exit.val, "usage");
      const _p$18 = "sign-metadata --input FILE --out FILE";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$3, _p$18]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
    }
    const _arg = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "createPrivateKey");
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "readFile");
    const _tmp$3 = v_required_environment.val;
    const _p$18 = "MOONDESK_UPDATE_PRIVATE_KEY_FILE";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_p$18]);
    let _tmp$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$4 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$4]);
    let _tmp$5;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$5 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$5, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS863(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS6628State__2(_cont_param, bindings, v_exit, v_fail, v_write_fresh, v_args, v_key, _cont, _err_cont, _arg));
        let _tmp$6;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$6 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$7 = _tmp$6;
        if (_tmp$7.$tag === 1) {
          const _Some = _tmp$7;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$6;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$6 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$7 = _tmp$6;
    if (_tmp$7.$tag === 1) {
      const _Some = _tmp$7;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS863(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS6628State__2(_payload, bindings, v_exit, v_fail, v_write_fresh, v_args, v_key, _cont, _err_cont, _arg));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_command_sign_metadata.val = _p$16;
  const _p$17 = (arg_0) => {
    const v_app = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "app");
    const v_upload_archive = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "uploadArchive");
    const v_archive = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "archive");
    const v_dmg = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "dmg");
    const v_identity = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "identity");
    const v_profile = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "profile");
    const v_entitlements = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "entitlements");
    const _p$18 = "codesign";
    const _p$19 = "--force";
    const _p$20 = "--deep";
    const _p$21 = "--options";
    const _p$22 = "runtime";
    const _p$23 = "--timestamp";
    const _p$24 = "--entitlements";
    const _p$25 = "--sign";
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$19, _p$20, _p$21, _p$22, _p$23, _p$24, v_entitlements, _p$25, v_identity, v_app]);
    const _p$26 = "Developer ID signing";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$18, _tmp$2, _p$26]);
    const _p$27 = "codesign";
    const _p$28 = "--verify";
    const _p$29 = "--deep";
    const _p$30 = "--strict";
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$28, _p$29, _p$30, v_app]);
    const _p$31 = "app signature verification";
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$27, _tmp$4, _p$31]);
    const _p$32 = "ditto";
    const _p$33 = "-c";
    const _p$34 = "-k";
    const _p$35 = "--keepParent";
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$33, _p$34, _p$35, v_app, v_upload_archive]);
    const _p$36 = "temporary app notary upload creation";
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$32, _tmp$6, _p$36]);
    const _p$37 = "xcrun";
    const _p$38 = "notarytool";
    const _p$39 = "submit";
    const _p$40 = "--keychain-profile";
    const _p$41 = "--wait";
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$38, _p$39, v_upload_archive, _p$40, v_profile, _p$41]);
    const _p$42 = "app notarization";
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$37, _tmp$8, _p$42]);
    const _p$43 = "xcrun";
    const _p$44 = "stapler";
    const _p$45 = "staple";
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$44, _p$45, v_app]);
    const _p$46 = "app stapling";
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$43, _tmp$10, _p$46]);
    const _p$47 = "xcrun";
    const _p$48 = "stapler";
    const _p$49 = "validate";
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$48, _p$49, v_app]);
    const _p$50 = "app staple validation";
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$47, _tmp$12, _p$50]);
    const _p$51 = "ditto";
    const _p$52 = "-c";
    const _p$53 = "-k";
    const _p$54 = "--keepParent";
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$52, _p$53, _p$54, v_app, v_archive]);
    const _p$55 = "distributed ZIP creation from stapled app";
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$51, _tmp$14, _p$55]);
    const _p$56 = "hdiutil";
    const _p$57 = "create";
    const _p$58 = "-volname";
    const _p$59 = "MoonDesk";
    const _p$60 = "-srcfolder";
    const _p$61 = "-ov";
    const _p$62 = "-format";
    const _p$63 = "UDZO";
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$57, _p$58, _p$59, _p$60, v_app, _p$61, _p$62, _p$63, v_dmg]);
    const _p$64 = "DMG creation from stapled app";
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$56, _tmp$16, _p$64]);
    const _p$65 = "codesign";
    const _p$66 = "--force";
    const _p$67 = "--timestamp";
    const _p$68 = "--sign";
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$66, _p$67, _p$68, v_identity, v_dmg]);
    const _p$69 = "DMG signing";
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$65, _tmp$18, _p$69]);
    const _p$70 = "xcrun";
    const _p$71 = "notarytool";
    const _p$72 = "submit";
    const _p$73 = "--keychain-profile";
    const _p$74 = "--wait";
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$71, _p$72, v_dmg, _p$73, v_profile, _p$74]);
    const _p$75 = "DMG notarization";
    const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$70, _tmp$20, _p$75]);
    const _p$76 = "xcrun";
    const _p$77 = "stapler";
    const _p$78 = "staple";
    const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$77, _p$78, v_dmg]);
    const _p$79 = "DMG stapling";
    const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$76, _tmp$22, _p$79]);
    const _p$80 = "xcrun";
    const _p$81 = "stapler";
    const _p$82 = "validate";
    const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$81, _p$82, v_dmg]);
    const _p$83 = "DMG staple validation";
    const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$80, _tmp$24, _p$83]);
    const _p$84 = "internal";
    const _p$85 = "reconcile-release-manifests";
    const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$85, v_archive, v_dmg]);
    const _p$86 = "internal manifest/checksum reconciliation";
    return _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$3, _tmp$5, _tmp$7, _tmp$9, _tmp$11, _tmp$13, _tmp$15, _tmp$17, _tmp$19, _tmp$21, _tmp$23, _tmp$25, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$84, _tmp$26, _p$86])]);
  };
  v_credentialed_command_plan.val = _p$17;
  const _p$18 = (v_release_root, v_app, v_archive, v_dmg) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path");
    const _p$19 = "release-manifest.json";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "join", [v_release_root, _p$19]);
    let v_manifest_path;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_manifest_path = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path");
    const _p$20 = "updates.json";
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "join", [v_release_root, _p$20]);
    let v_updates_path;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      v_updates_path = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_json_file.val, [v_manifest_path]);
    let _tmp$4;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$4 = _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$4, (_cont_param) => {
      let _err;
      _L: {
        const _bind$7 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS865(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__9(_cont_param, bindings, v_portable, v_json_file, v_digest, v_run, v_release_root, v_app, v_archive, v_dmg, v_manifest_path, v_updates_path, _cont, _err_cont));
        let _tmp$5;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$5 = _ok._0;
        } else {
          const _err$2 = _bind$7;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$5;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$5 = _ok._0;
    } else {
      return _bind$6;
    }
    const _tmp$6 = _tmp$5;
    if (_tmp$6.$tag === 1) {
      const _Some = _tmp$6;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS865(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS7118State__9(_payload, bindings, v_portable, v_json_file, v_digest, v_run, v_release_root, v_app, v_archive, v_dmg, v_manifest_path, v_updates_path, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_reconcile_release.val = _p$18;
  const _p$19 = (v_args) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _p$20 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_args, "length"), 6);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$20, () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(0));
      const _p$21 = "--app";
      const _p$22 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$21);
      return _p$22;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(2));
      const _p$21 = "--archive";
      const _p$22 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$21);
      return _p$22;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(4));
      const _p$21 = "--dmg";
      const _p$22 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$21);
      return _p$22;
    }))) {
      const _tmp$2 = v_fail.val;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exit.val, "usage");
      const _p$21 = "credentialed --app APP --archive ZIP --dmg DMG";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$3, _p$21]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
    }
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("process"), "platform");
    const _p$21 = "darwin";
    const _p$22 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$21);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$22)) {
      const _tmp$3 = v_fail.val;
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exit.val, "missing");
      const _p$23 = "credentialed distribution requires macOS";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_tmp$4, _p$23]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
    }
    const _tmp$3 = v_required_environment.val;
    const _p$23 = "MOONDESK_DEVELOPER_ID_APPLICATION";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_p$23]);
    let v_identity;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_identity = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$4 = v_required_environment.val;
    const _p$24 = "MOONDESK_NOTARY_KEYCHAIN_PROFILE";
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$4, [_p$24]);
    let v_profile;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      v_profile = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$5 = v_required_environment.val;
    const _p$25 = "MOONDESK_UPDATE_PRIVATE_KEY_FILE";
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$5, [_p$25]);
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path"), "resolve", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(1))]);
    let v_app;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      v_app = _ok._0;
    } else {
      return _bind$6;
    }
    const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path"), "resolve", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(3))]);
    let v_archive;
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      v_archive = _ok._0;
    } else {
      return _bind$7;
    }
    const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path"), "resolve", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(5))]);
    let v_dmg;
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      v_dmg = _ok._0;
    } else {
      return _bind$8;
    }
    const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path"), "dirname", [v_app]);
    let v_release_root;
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      v_release_root = _ok._0;
    } else {
      return _bind$9;
    }
    const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path"), "dirname", [v_archive]);
    let _tmp$6;
    if (_bind$10.$tag === 1) {
      const _ok = _bind$10;
      _tmp$6 = _ok._0;
    } else {
      return _bind$10;
    }
    const _p$26 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$6, v_release_root);
    const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_p$26, () => {
      const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path"), "dirname", [v_dmg]);
      let _tmp$7;
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        _tmp$7 = _ok._0;
      } else {
        return _bind$12;
      }
      const _p$27 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$7, v_release_root);
      return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$27);
    });
    let _tmp$7;
    if (_bind$11.$tag === 1) {
      const _ok = _bind$11;
      _tmp$7 = _ok._0;
    } else {
      return _bind$11;
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$7)) {
      const _tmp$8 = v_fail.val;
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exit.val, "unsafe");
      const _p$27 = "app, archive, and DMG must be direct entries in one release root";
      const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$8, [_tmp$9, _p$27]);
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        _ok._0;
      } else {
        return _bind$12;
      }
    }
    const _p$27 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_archive)}.notary-upload.zip`;
    const v_upload_archive = _p$27;
    const _tmp$8 = v_credentialed_command_plan.val;
    const _tmp$9 = { _0: "app", _1: v_app };
    const _tmp$10 = { _0: "uploadArchive", _1: v_upload_archive };
    const _tmp$11 = { _0: "archive", _1: v_archive };
    const _tmp$12 = { _0: "dmg", _1: v_dmg };
    const _tmp$13 = { _0: "identity", _1: v_identity };
    const _tmp$14 = { _0: "profile", _1: v_profile };
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path");
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "path");
    const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "fileURLToPath"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "meta"), "url")]);
    let _tmp$17;
    if (_bind$12.$tag === 1) {
      const _ok = _bind$12;
      _tmp$17 = _ok._0;
    } else {
      return _bind$12;
    }
    const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$16, "dirname", [_tmp$17]);
    let _tmp$18;
    if (_bind$13.$tag === 1) {
      const _ok = _bind$13;
      _tmp$18 = _ok._0;
    } else {
      return _bind$13;
    }
    const _tmp$19 = _tmp$18;
    const _p$28 = "../packaging/macos/MoonDesk.entitlements";
    const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$15, "resolve", [_tmp$19, _p$28]);
    let _tmp$20;
    if (_bind$14.$tag === 1) {
      const _ok = _bind$14;
      _tmp$20 = _ok._0;
    } else {
      return _bind$14;
    }
    const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$8, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, _tmp$14, { _0: "entitlements", _1: _tmp$20 }], 7))]);
    let v_plan;
    if (_bind$15.$tag === 1) {
      const _ok = _bind$15;
      v_plan = _ok._0;
    } else {
      return _bind$15;
    }
    const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "rm"), [v_upload_archive, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "force", _1: true }], 1))]);
    let _tmp$21;
    if (_bind$16.$tag === 1) {
      const _ok = _bind$16;
      _tmp$21 = _ok._0;
    } else {
      return _bind$16;
    }
    const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$21, (_cont_param) => {
      let _err;
      _L: {
        const _bind$18 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS9978State__4(_cont_param, bindings, v_run, v_reconcile_release, v_app, v_archive, v_dmg, v_release_root, v_upload_archive, v_plan, _cont, _err_cont));
        let _tmp$22;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$22 = _ok._0;
        } else {
          const _err$2 = _bind$18;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$23 = _tmp$22;
        if (_tmp$23.$tag === 1) {
          const _Some = _tmp$23;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$22;
    if (_bind$17.$tag === 1) {
      const _ok = _bind$17;
      _tmp$22 = _ok._0;
    } else {
      return _bind$17;
    }
    const _tmp$23 = _tmp$22;
    if (_tmp$23.$tag === 1) {
      const _Some = _tmp$23;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS9978State__4(_payload, bindings, v_run, v_reconcile_release, v_app, v_archive, v_dmg, v_release_root, v_upload_archive, v_plan, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_command_credentialed.val = _p$19;
  const _p$20 = (v_args) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _p$21 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_args, "length"), 6);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$21, () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(0));
      const _p$22 = "--app";
      const _p$23 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$22);
      return _p$23;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(2));
      const _p$22 = "--archive";
      const _p$23 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$22);
      return _p$23;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(4));
      const _p$22 = "--dmg";
      const _p$23 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$22);
      return _p$23;
    }))) {
      const _tmp$2 = v_fail.val;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exit.val, "usage");
      const _p$22 = "plan --app APP --archive ZIP --dmg DMG";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$3, _p$22]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
    }
    const _tmp$2 = v_credentialed_command_plan.val;
    const _tmp$3 = { _0: "app", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(1)) };
    const _p$22 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(3)))}.notary-upload.zip`;
    const _tmp$4 = { _0: "uploadArchive", _1: _p$22 };
    const _tmp$5 = { _0: "archive", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(3)) };
    const _tmp$6 = { _0: "dmg", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(5)) };
    const _p$23 = "${MOONDESK_DEVELOPER_ID_APPLICATION}";
    const _tmp$7 = { _0: "identity", _1: _p$23 };
    const _p$24 = "${MOONDESK_NOTARY_KEYCHAIN_PROFILE}";
    const _tmp$8 = { _0: "profile", _1: _p$24 };
    const _p$25 = "packaging/macos/MoonDesk.entitlements";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, { _0: "entitlements", _1: _p$25 }], 7))]);
    let v_plan;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_plan = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("console");
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
    const _p$26 = (arg_0) => {
      const v_command = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "0");
      const v_command_args = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "1");
      const v_label = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "2");
      return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "command", _1: v_command }, { _0: "args", _1: v_command_args }, { _0: "label", _1: v_label }], 3));
    };
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_plan, "map", [_p$26]);
    let _tmp$11;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$11 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "stringify", [_tmp$11, _M0FP36vectie14moondesk_2dweb6bridge11null__value, 2]);
    let _tmp$12;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$12 = _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "log", [_tmp$12]);
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _ok._0;
    } else {
      return _bind$6;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
  });
  v_command_plan.val = _p$20;
  const _p$21 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("process"), "argv"), "slice", [2]);
    let group_14376;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      group_14376 = _ok._0;
    } else {
      return _bind$3;
    }
    const v_command = _M0FP36vectie14moondesk_2dweb6bridge3get(group_14376, "0");
    const v_args = _M0FP36vectie14moondesk_2dweb6bridge4call(group_14376, "slice", [1]);
    const _p$22 = "identity";
    const _p$23 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_command, _p$22);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$23)) {
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_command_identity.val, [v_args]);
      let _tmp$2;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$2 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$2, (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__1(_cont_param));
          let _tmp$3;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$6;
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
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$3 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$4 = _tmp$3;
      if (_tmp$4.$tag === 1) {
        const _Some = _tmp$4;
        const _payload = _Some._0;
        return _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__1(_payload));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    } else {
      const _p$24 = "channel";
      const _p$25 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_command, _p$24);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$25)) {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_command_channel.val, [v_args]);
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$2, (_cont_param) => {
          let _err;
          _L: {
            const _bind$6 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__2(_cont_param));
            let _tmp$3;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$6;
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
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$3 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          return _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__2(_payload));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      } else {
        const _p$26 = "validate-channel";
        const _p$27 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_command, _p$26);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$27)) {
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_command_validate_channel.val, [v_args]);
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            return _bind$4;
          }
          const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$2, (_cont_param) => {
            let _err;
            _L: {
              const _bind$6 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__3(_cont_param));
              let _tmp$3;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _tmp$3 = _ok._0;
              } else {
                const _err$2 = _bind$6;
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
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$3 = _ok._0;
          } else {
            return _bind$5;
          }
          const _tmp$4 = _tmp$3;
          if (_tmp$4.$tag === 1) {
            const _Some = _tmp$4;
            const _payload = _Some._0;
            return _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__3(_payload));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          const _p$28 = "sign-metadata";
          const _p$29 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_command, _p$28);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$29)) {
            const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_command_sign_metadata.val, [v_args]);
            let _tmp$2;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$2 = _ok._0;
            } else {
              return _bind$4;
            }
            const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$2, (_cont_param) => {
              let _err;
              _L: {
                const _bind$6 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__4(_cont_param));
                let _tmp$3;
                if (_bind$6.$tag === 1) {
                  const _ok = _bind$6;
                  _tmp$3 = _ok._0;
                } else {
                  const _err$2 = _bind$6;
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
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$3 = _ok._0;
            } else {
              return _bind$5;
            }
            const _tmp$4 = _tmp$3;
            if (_tmp$4.$tag === 1) {
              const _Some = _tmp$4;
              const _payload = _Some._0;
              return _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__4(_payload));
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          } else {
            const _p$30 = "credentialed";
            const _p$31 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_command, _p$30);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$31)) {
              const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_command_credentialed.val, [v_args]);
              let _tmp$2;
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _tmp$2 = _ok._0;
              } else {
                return _bind$4;
              }
              const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$2, (_cont_param) => {
                let _err;
                _L: {
                  const _bind$6 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__5(_cont_param));
                  let _tmp$3;
                  if (_bind$6.$tag === 1) {
                    const _ok = _bind$6;
                    _tmp$3 = _ok._0;
                  } else {
                    const _err$2 = _bind$6;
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
              if (_bind$5.$tag === 1) {
                const _ok = _bind$5;
                _tmp$3 = _ok._0;
              } else {
                return _bind$5;
              }
              const _tmp$4 = _tmp$3;
              if (_tmp$4.$tag === 1) {
                const _Some = _tmp$4;
                const _payload = _Some._0;
                return _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__5(_payload));
              } else {
                return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
              }
            } else {
              const _p$32 = "plan";
              const _p$33 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_command, _p$32);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$33)) {
                const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_command_plan.val, [v_args]);
                let _tmp$2;
                if (_bind$4.$tag === 1) {
                  const _ok = _bind$4;
                  _tmp$2 = _ok._0;
                } else {
                  return _bind$4;
                }
                const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$2, (_cont_param) => {
                  let _err;
                  _L: {
                    const _bind$6 = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__6(_cont_param));
                    let _tmp$3;
                    if (_bind$6.$tag === 1) {
                      const _ok = _bind$6;
                      _tmp$3 = _ok._0;
                    } else {
                      const _err$2 = _bind$6;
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
                if (_bind$5.$tag === 1) {
                  const _ok = _bind$5;
                  _tmp$3 = _ok._0;
                } else {
                  return _bind$5;
                }
                const _tmp$4 = _tmp$3;
                if (_tmp$4.$tag === 1) {
                  const _Some = _tmp$4;
                  const _payload = _Some._0;
                  return _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__6(_payload));
                } else {
                  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
                }
              } else {
                const _tmp$2 = v_fail.val;
                const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exit.val, "usage");
                const _p$34 = "commands: identity, channel, validate-channel, sign-metadata, plan, credentialed";
                const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$3, _p$34]);
                if (_bind$4.$tag === 1) {
                  const _ok = _bind$4;
                  _ok._0;
                } else {
                  return _bind$4;
                }
                return _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moondesk_2dweb20phase9__release__mjs62_24vectie_2fmoondesk_2dweb_2fphase9__release__mjs_2einitializeL5StateS11048State__0(undefined));
              }
            }
          }
        }
      }
    }
  });
  v_main.val = _p$21;
  v_exit.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "freeze", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "usage", _1: 64 }, { _0: "invalid", _1: 65 }, { _0: "unsafe", _1: 66 }, { _0: "missing", _1: 67 }, { _0: "drift", _1: 68 }, { _0: "immutable", _1: 69 }], 6))]);
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_main.val, []);
  const _p$22 = (v_error) => {
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("console");
    const _p$23 = `phase9 release: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_error, "message"))}`;
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "error", [_p$23]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("process"), "exitCode", _M0FP36vectie14moondesk_2dweb6bridge8or__else(_M0FP36vectie14moondesk_2dweb6bridge3get(v_error, "exitCode"), () => 1));
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "catch", [_p$22]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "credentialedCommandPlan", _1: v_credentialed_command_plan.val }], 1));
}

const deskModule = _M0FP36vectie14moondesk_2dweb20phase9__release__mjs10initialize({meta: import.meta, "createHash": deskImport0["createHash"], "createPrivateKey": deskImport0["createPrivateKey"], "sign": deskImport0["sign"], "mkdir": deskImport1["mkdir"], "readFile": deskImport1["readFile"], "rename": deskImport1["rename"], "rm": deskImport1["rm"], "stat": deskImport1["stat"], "writeFile": deskImport1["writeFile"], "path": deskImport2["default"], "spawnSync": deskImport3["spawnSync"], "fileURLToPath": deskImport4["fileURLToPath"]});
export const credentialedCommandPlan = deskModule["credentialedCommandPlan"];
