// Generated from ui/desk-web/moonleaf_browser_smoke_mjs/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "node:assert/strict"
import * as deskImport1 from "node:fs"
import * as deskImport2 from "node:module"
import * as deskImport3 from "node:test"
import * as deskImport4 from "node:url"
import * as deskImport5 from "./fixtures/moonleaf/graphics.mjs"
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
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709_2afor__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709_2afor__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__5.prototype.$tag = 5;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__6(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__6.prototype.$tag = 6;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__7(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__7.prototype.$tag = 7;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__8(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__8.prototype.$tag = 8;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__9(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__9.prototype.$tag = 9;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__10(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__10.prototype.$tag = 10;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__11(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__11.prototype.$tag = 11;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__12(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__12.prototype.$tag = 12;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__13(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__13.prototype.$tag = 13;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__14(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__14.prototype.$tag = 14;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__15(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__15.prototype.$tag = 15;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__16(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__16.prototype.$tag = 16;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__17(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__17.prototype.$tag = 17;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__18(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__18.prototype.$tag = 18;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__19(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__19.prototype.$tag = 19;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__20(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__20.prototype.$tag = 20;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__21(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__21.prototype.$tag = 21;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__22(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__22.prototype.$tag = 22;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__23(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__23.prototype.$tag = 23;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__24(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__24.prototype.$tag = 24;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__25(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__25.prototype.$tag = 25;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__26(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__26.prototype.$tag = 26;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__27(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__27.prototype.$tag = 27;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__28(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__28.prototype.$tag = 28;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__29(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__29.prototype.$tag = 29;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__30(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__30.prototype.$tag = 30;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__31(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__31.prototype.$tag = 31;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__32(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__32.prototype.$tag = 32;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__33(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__33.prototype.$tag = 33;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__34(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__34.prototype.$tag = 34;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__35(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__35.prototype.$tag = 35;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__36(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__36.prototype.$tag = 36;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__37(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__37.prototype.$tag = 37;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__38(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__38.prototype.$tag = 38;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__39(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__39.prototype.$tag = 39;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__40(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__40.prototype.$tag = 40;
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__5.prototype.$tag = 5;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__6(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__6.prototype.$tag = 6;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__7(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__7.prototype.$tag = 7;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__8(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__8.prototype.$tag = 8;
function _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__9(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__9.prototype.$tag = 9;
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
function _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS781(_state) {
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
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS781(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_cont_param));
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
    return _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS781(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS800(_state) {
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
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS800(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_cont_param));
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
    return _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS800(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_err));
  }, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__);
  return _p$2;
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
function _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS830(_state) {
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
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS830(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(_cont_param));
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
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS830(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(_cont_param));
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
      return _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS830(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(_payload));
    }
  }
  return _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS830(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(_err));
}
function _M0FP36vectie14moondesk_2dweb6bridge7resolve(item, _cont, _err_cont) {
  return _M0FP36vectie14moondesk_2dweb6bridge4wait(() => item, _cont, _err_cont);
}
function _M0FP36vectie14moondesk_2dweb6bridge13checked__call(target, key, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge4call(target, key, args));
}
function _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_errors = _State_0._3;
        const v_unexpected = _State_0._2;
        const bindings = _State_0._1;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [v_errors, _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [v_unexpected, _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._9;
        const _bind$5 = _$42$for_1._8;
        const _bind$6 = _$42$for_1._7;
        const v_preview = _$42$for_1._6;
        const v_page = _$42$for_1._5;
        const v_errors$2 = _$42$for_1._4;
        const v_unexpected$2 = _$42$for_1._3;
        const v_shot = _$42$for_1._2;
        const bindings$2 = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$6) {
          const item_7151 = _bind$5[_];
          const _p$2 = "#";
          const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_page, "locator", [_M0FP36vectie14moondesk_2dweb6bridge3add(_p$2, item_7151)]);
          let _tmp$3;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$3 = _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "click", []);
          let _tmp$4;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$4 = _ok._0;
          } else {
            return _bind$8;
          }
          const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$4, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$10 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__10(_cont_param, bindings$2, v_shot, v_unexpected$2, v_errors$2, v_page, v_preview, item_7151, _, _bind$6, _bind$5, _cont, _err_cont));
              let _bind$11;
              if (_bind$10.$tag === 1) {
                const _ok = _bind$10;
                _bind$11 = _ok._0;
              } else {
                const _err$2 = _bind$10;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$11 === undefined) {
                return;
              } else {
                const _Some = _bind$11;
                const _payload = _Some;
                _cont(_payload);
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _tmp$5;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$5 = _ok._0;
          } else {
            return _bind$9;
          }
          const _tmp$6 = _tmp$5;
          if (_tmp$6.$tag === 1) {
            const _Some = _tmp$6;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__10(_payload, bindings$2, v_shot, v_unexpected$2, v_errors$2, v_page, v_preview, item_7151, _, _bind$6, _bind$5, _cont, _err_cont);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__0(undefined, bindings$2, v_unexpected$2, v_errors$2);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._10;
        const _bind$7 = _State_2._9;
        const _bind$8 = _State_2._8;
        const _$2 = _State_2._7;
        const v_preview$2 = _State_2._6;
        const v_page$2 = _State_2._5;
        const v_errors$3 = _State_2._4;
        const v_unexpected$3 = _State_2._3;
        const v_shot$2 = _State_2._2;
        const bindings$3 = _State_2._1;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709_2afor__1(_$2 + 1 | 0, bindings$3, v_shot$2, v_unexpected$3, v_errors$3, v_page$2, v_preview$2, _bind$8, _bind$7, _err_cont$2);
        continue _L;
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._12;
        const _cont$2 = _State_3._11;
        const _bind$9 = _State_3._10;
        const _bind$10 = _State_3._9;
        const _$3 = _State_3._8;
        const v_kind = _State_3._7;
        const v_preview$3 = _State_3._6;
        const v_page$3 = _State_3._5;
        const v_errors$4 = _State_3._4;
        const v_unexpected$4 = _State_3._3;
        const v_shot$3 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _p$2 = "moonleaf-";
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_shot$3, [_M0FP36vectie14moondesk_2dweb6bridge3add(_p$2, v_kind)]);
        let _tmp$3;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$3 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_preview$3, "screenshot", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "path", _1: _tmp$3 }], 1))]);
        let _tmp$4;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$4 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$4, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$14 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__2(_cont_param, bindings$4, v_shot$3, v_unexpected$4, v_errors$4, v_page$3, v_preview$3, _$3, _bind$10, _bind$9, _err_cont$3));
            let _bind$15;
            if (_bind$14.$tag === 1) {
              const _ok = _bind$14;
              _bind$15 = _ok._0;
            } else {
              const _err$2 = _bind$14;
              _err = _err$2._0;
              break _L$2;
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
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$5;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$5 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__2(_payload, bindings$4, v_shot$3, v_unexpected$4, v_errors$4, v_page$3, v_preview$3, _$3, _bind$10, _bind$9, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _arg = _State_4._14;
        const _arg$2 = _State_4._13;
        const _err_cont$4 = _State_4._12;
        const _cont$3 = _State_4._11;
        const _bind$14 = _State_4._10;
        const _bind$15 = _State_4._9;
        const _$4 = _State_4._8;
        const v_kind$2 = _State_4._7;
        const v_preview$4 = _State_4._6;
        const v_page$4 = _State_4._5;
        const v_errors$5 = _State_4._4;
        const v_unexpected$5 = _State_4._3;
        const v_shot$4 = _State_4._2;
        const bindings$5 = _State_4._1;
        const _cont_param = _State_4._0;
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_arg, [_cont_param]);
        let _tmp$7;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$7 = _ok._0;
        } else {
          return _bind$16;
        }
        const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_tmp$7, 2000, ">");
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$2, "ok", [_p$3]);
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _ok._0;
        } else {
          return _bind$17;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__3(undefined, bindings$5, v_shot$4, v_unexpected$5, v_errors$5, v_page$4, v_preview$4, v_kind$2, _$4, _bind$15, _bind$14, _cont$3, _err_cont$4);
        continue _L;
      }
      case 5: {
        const _State_5 = _state$2;
        const _arg$3 = _State_5._13;
        const _err_cont$5 = _State_5._12;
        const _cont$4 = _State_5._11;
        const _bind$18 = _State_5._10;
        const _bind$19 = _State_5._9;
        const _$5 = _State_5._8;
        const v_kind$3 = _State_5._7;
        const v_preview$5 = _State_5._6;
        const v_page$5 = _State_5._5;
        const v_errors$6 = _State_5._4;
        const v_unexpected$6 = _State_5._3;
        const v_shot$5 = _State_5._2;
        const bindings$6 = _State_5._1;
        const _cont_param$2 = _State_5._0;
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$3, "parse", [_cont_param$2]);
        let v_colors;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          v_colors = _ok._0;
        } else {
          return _bind$20;
        }
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert");
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_colors, "slice", [0, 4]);
        let _tmp$9;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$9 = _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "deepEqual", [_tmp$9, _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge4list([255, 0, 0]), _M0FP36vectie14moondesk_2dweb6bridge4list([0, 255, 0]), _M0FP36vectie14moondesk_2dweb6bridge4list([0, 0, 255]), _M0FP36vectie14moondesk_2dweb6bridge4list([255, 238, 0])])]);
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _ok._0;
        } else {
          return _bind$22;
        }
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert");
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_colors, "slice", [4, 6]);
        let _tmp$11;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$11 = _ok._0;
        } else {
          return _bind$23;
        }
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "deepEqual", [_tmp$11, _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge4list([38, 64, 204]), _M0FP36vectie14moondesk_2dweb6bridge4list([255, 255, 255])])]);
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _ok._0;
        } else {
          return _bind$24;
        }
        const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert");
        const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_colors, _M0FP36vectie14moondesk_2dweb6bridge4text(6)), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), 200, ">");
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$12, "ok", [_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$4, () => {
          const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_colors, _M0FP36vectie14moondesk_2dweb6bridge4text(6)), _M0FP36vectie14moondesk_2dweb6bridge4text(2)), 60, "<");
          return _p$5;
        })]);
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _ok._0;
        } else {
          return _bind$25;
        }
        const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert");
        const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_colors, _M0FP36vectie14moondesk_2dweb6bridge4text(7)), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), 240, ">");
        const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$13, "ok", [_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$5, () => {
          const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_colors, _M0FP36vectie14moondesk_2dweb6bridge4text(7)), _M0FP36vectie14moondesk_2dweb6bridge4text(2)), 15, "<");
          return _p$6;
        })]);
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _ok._0;
        } else {
          return _bind$26;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__3(undefined, bindings$6, v_shot$5, v_unexpected$6, v_errors$6, v_page$5, v_preview$5, v_kind$3, _$5, _bind$19, _bind$18, _cont$4, _err_cont$5);
        continue _L;
      }
      case 6: {
        const _State_6 = _state$2;
        const _arg$4 = _State_6._14;
        const _err_cont$6 = _State_6._13;
        const _cont$5 = _State_6._12;
        const _bind$27 = _State_6._11;
        const _bind$28 = _State_6._10;
        const _$6 = _State_6._9;
        const v_canvas = _State_6._8;
        const v_kind$4 = _State_6._7;
        const v_preview$6 = _State_6._6;
        const v_page$6 = _State_6._5;
        const v_errors$7 = _State_6._4;
        const v_unexpected$7 = _State_6._3;
        const v_shot$6 = _State_6._2;
        const bindings$7 = _State_6._1;
        const _cont_param$3 = _State_6._0;
        const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$4, "equal", [_cont_param$3, _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _ok._0;
        } else {
          return _bind$29;
        }
        const _p$6 = "truetype";
        const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_kind$4, _p$6);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
          const _arg$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$7, "assert");
          const _arg$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("Number");
          const _p$8 = "data-black";
          const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_canvas, "getAttribute", [_p$8]);
          let _tmp$14;
          if (_bind$30.$tag === 1) {
            const _ok = _bind$30;
            _tmp$14 = _ok._0;
          } else {
            return _bind$30;
          }
          const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$14, (_cont_param$4) => {
            let _err;
            _L$2: {
              const _bind$32 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__4(_cont_param$4, bindings$7, v_shot$6, v_unexpected$7, v_errors$7, v_page$6, v_preview$6, v_kind$4, _$6, _bind$28, _bind$27, _cont$5, _err_cont$6, _arg$5, _arg$6));
              let _bind$33;
              if (_bind$32.$tag === 1) {
                const _ok = _bind$32;
                _bind$33 = _ok._0;
              } else {
                const _err$2 = _bind$32;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$33 === undefined) {
                return;
              } else {
                const _Some = _bind$33;
                const _payload = _Some;
                _cont$5(_payload);
                return;
              }
            }
            _err_cont$6(_err);
          }, _err_cont$6);
          let _tmp$15;
          if (_bind$31.$tag === 1) {
            const _ok = _bind$31;
            _tmp$15 = _ok._0;
          } else {
            return _bind$31;
          }
          const _tmp$16 = _tmp$15;
          if (_tmp$16.$tag === 1) {
            const _Some = _tmp$16;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__4(_payload, bindings$7, v_shot$6, v_unexpected$7, v_errors$7, v_page$6, v_preview$6, v_kind$4, _$6, _bind$28, _bind$27, _cont$5, _err_cont$6, _arg$5, _arg$6);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          const _arg$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
          const _p$8 = "data-colors";
          const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_canvas, "getAttribute", [_p$8]);
          let _tmp$14;
          if (_bind$30.$tag === 1) {
            const _ok = _bind$30;
            _tmp$14 = _ok._0;
          } else {
            return _bind$30;
          }
          const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$14, (_cont_param$4) => {
            let _err;
            _L$2: {
              const _bind$32 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__5(_cont_param$4, bindings$7, v_shot$6, v_unexpected$7, v_errors$7, v_page$6, v_preview$6, v_kind$4, _$6, _bind$28, _bind$27, _cont$5, _err_cont$6, _arg$5));
              let _bind$33;
              if (_bind$32.$tag === 1) {
                const _ok = _bind$32;
                _bind$33 = _ok._0;
              } else {
                const _err$2 = _bind$32;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$33 === undefined) {
                return;
              } else {
                const _Some = _bind$33;
                const _payload = _Some;
                _cont$5(_payload);
                return;
              }
            }
            _err_cont$6(_err);
          }, _err_cont$6);
          let _tmp$15;
          if (_bind$31.$tag === 1) {
            const _ok = _bind$31;
            _tmp$15 = _ok._0;
          } else {
            return _bind$31;
          }
          const _tmp$16 = _tmp$15;
          if (_tmp$16.$tag === 1) {
            const _Some = _tmp$16;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__5(_payload, bindings$7, v_shot$6, v_unexpected$7, v_errors$7, v_page$6, v_preview$6, v_kind$4, _$6, _bind$28, _bind$27, _cont$5, _err_cont$6, _arg$5);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }
      }
      case 7: {
        const _State_7 = _state$2;
        const _err_cont$7 = _State_7._13;
        const _cont$6 = _State_7._12;
        const _bind$30 = _State_7._11;
        const _bind$31 = _State_7._10;
        const _$7 = _State_7._9;
        const v_canvas$2 = _State_7._8;
        const v_kind$5 = _State_7._7;
        const v_preview$7 = _State_7._6;
        const v_page$7 = _State_7._5;
        const v_errors$8 = _State_7._4;
        const v_unexpected$8 = _State_7._3;
        const v_shot$7 = _State_7._2;
        const bindings$8 = _State_7._1;
        const _arg$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "assert");
        const _p$8 = "data-system-fonts";
        const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_canvas$2, "getAttribute", [_p$8]);
        let _tmp$14;
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _tmp$14 = _ok._0;
        } else {
          return _bind$32;
        }
        const _bind$33 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$14, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$34 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__6(_cont_param$4, bindings$8, v_shot$7, v_unexpected$8, v_errors$8, v_page$7, v_preview$7, v_kind$5, v_canvas$2, _$7, _bind$31, _bind$30, _cont$6, _err_cont$7, _arg$5));
            let _bind$35;
            if (_bind$34.$tag === 1) {
              const _ok = _bind$34;
              _bind$35 = _ok._0;
            } else {
              const _err$2 = _bind$34;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$35 === undefined) {
              return;
            } else {
              const _Some = _bind$35;
              const _payload = _Some;
              _cont$6(_payload);
              return;
            }
          }
          _err_cont$7(_err);
        }, _err_cont$7);
        let _tmp$15;
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          _tmp$15 = _ok._0;
        } else {
          return _bind$33;
        }
        const _tmp$16 = _tmp$15;
        if (_tmp$16.$tag === 1) {
          const _Some = _tmp$16;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__6(_payload, bindings$8, v_shot$7, v_unexpected$8, v_errors$8, v_page$7, v_preview$7, v_kind$5, v_canvas$2, _$7, _bind$31, _bind$30, _cont$6, _err_cont$7, _arg$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 8: {
        const _State_8 = _state$2;
        const _arg$6 = _State_8._13;
        const _err_cont$8 = _State_8._12;
        const _cont$7 = _State_8._11;
        const _bind$34 = _State_8._10;
        const _bind$35 = _State_8._9;
        const _$8 = _State_8._8;
        const v_kind$6 = _State_8._7;
        const v_preview$8 = _State_8._6;
        const v_page$8 = _State_8._5;
        const v_errors$9 = _State_8._4;
        const v_unexpected$9 = _State_8._3;
        const v_shot$8 = _State_8._2;
        const bindings$9 = _State_8._1;
        const _cont_param$4 = _State_8._0;
        const _bind$36 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$6, "equal", [_cont_param$4, 0]);
        if (_bind$36.$tag === 1) {
          const _ok = _bind$36;
          _ok._0;
        } else {
          return _bind$36;
        }
        const _p$9 = "canvas[aria-label=\"Page 1 of 1\"][data-black]";
        const _bind$37 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_preview$8, "locator", [_p$9]);
        let v_canvas$3;
        if (_bind$37.$tag === 1) {
          const _ok = _bind$37;
          v_canvas$3 = _ok._0;
        } else {
          return _bind$37;
        }
        const _bind$38 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_canvas$3, "waitFor", []);
        let _tmp$17;
        if (_bind$38.$tag === 1) {
          const _ok = _bind$38;
          _tmp$17 = _ok._0;
        } else {
          return _bind$38;
        }
        const _bind$39 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$17, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$40 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__7(_cont_param$5, bindings$9, v_shot$8, v_unexpected$9, v_errors$9, v_page$8, v_preview$8, v_kind$6, v_canvas$3, _$8, _bind$35, _bind$34, _cont$7, _err_cont$8));
            let _bind$41;
            if (_bind$40.$tag === 1) {
              const _ok = _bind$40;
              _bind$41 = _ok._0;
            } else {
              const _err$2 = _bind$40;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$41 === undefined) {
              return;
            } else {
              const _Some = _bind$41;
              const _payload = _Some;
              _cont$7(_payload);
              return;
            }
          }
          _err_cont$8(_err);
        }, _err_cont$8);
        let _tmp$18;
        if (_bind$39.$tag === 1) {
          const _ok = _bind$39;
          _tmp$18 = _ok._0;
        } else {
          return _bind$39;
        }
        const _tmp$19 = _tmp$18;
        if (_tmp$19.$tag === 1) {
          const _Some = _tmp$19;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__7(_payload, bindings$9, v_shot$8, v_unexpected$9, v_errors$9, v_page$8, v_preview$8, v_kind$6, v_canvas$3, _$8, _bind$35, _bind$34, _cont$7, _err_cont$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 9: {
        const _State_9 = _state$2;
        const _err_cont$9 = _State_9._12;
        const _cont$8 = _State_9._11;
        const _bind$40 = _State_9._10;
        const _bind$41 = _State_9._9;
        const _$9 = _State_9._8;
        const v_kind$7 = _State_9._7;
        const v_preview$9 = _State_9._6;
        const v_page$9 = _State_9._5;
        const v_errors$10 = _State_9._4;
        const v_unexpected$10 = _State_9._3;
        const v_shot$9 = _State_9._2;
        const bindings$10 = _State_9._1;
        const _arg$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$10, "assert");
        const _p$10 = "[data-error]";
        const _bind$42 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_preview$9, "locator", [_p$10]);
        let _tmp$20;
        if (_bind$42.$tag === 1) {
          const _ok = _bind$42;
          _tmp$20 = _ok._0;
        } else {
          return _bind$42;
        }
        const _bind$43 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$20, "count", []);
        let _tmp$21;
        if (_bind$43.$tag === 1) {
          const _ok = _bind$43;
          _tmp$21 = _ok._0;
        } else {
          return _bind$43;
        }
        const _bind$44 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$21, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$45 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__8(_cont_param$5, bindings$10, v_shot$9, v_unexpected$10, v_errors$10, v_page$9, v_preview$9, v_kind$7, _$9, _bind$41, _bind$40, _cont$8, _err_cont$9, _arg$7));
            let _bind$46;
            if (_bind$45.$tag === 1) {
              const _ok = _bind$45;
              _bind$46 = _ok._0;
            } else {
              const _err$2 = _bind$45;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$46 === undefined) {
              return;
            } else {
              const _Some = _bind$46;
              const _payload = _Some;
              _cont$8(_payload);
              return;
            }
          }
          _err_cont$9(_err);
        }, _err_cont$9);
        let _tmp$22;
        if (_bind$44.$tag === 1) {
          const _ok = _bind$44;
          _tmp$22 = _ok._0;
        } else {
          return _bind$44;
        }
        const _tmp$23 = _tmp$22;
        if (_tmp$23.$tag === 1) {
          const _Some = _tmp$23;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__8(_payload, bindings$10, v_shot$9, v_unexpected$10, v_errors$10, v_page$9, v_preview$9, v_kind$7, _$9, _bind$41, _bind$40, _cont$8, _err_cont$9, _arg$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 10: {
        const _State_10 = _state$2;
        const _err_cont$10 = _State_10._12;
        const _cont$9 = _State_10._11;
        const _bind$45 = _State_10._10;
        const _bind$46 = _State_10._9;
        const _$10 = _State_10._8;
        const v_kind$8 = _State_10._7;
        const v_preview$10 = _State_10._6;
        const v_page$10 = _State_10._5;
        const v_errors$11 = _State_10._4;
        const v_unexpected$11 = _State_10._3;
        const v_shot$10 = _State_10._2;
        const bindings$11 = _State_10._1;
        const _p$11 = "#editor[data-complete=\"";
        const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$11, v_kind$8);
        const _p$12 = "\"]";
        const _bind$47 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_page$10, "locator", [_M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$24, _p$12)]);
        let _tmp$25;
        if (_bind$47.$tag === 1) {
          const _ok = _bind$47;
          _tmp$25 = _ok._0;
        } else {
          return _bind$47;
        }
        const _bind$48 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$25, "waitFor", []);
        let _tmp$26;
        if (_bind$48.$tag === 1) {
          const _ok = _bind$48;
          _tmp$26 = _ok._0;
        } else {
          return _bind$48;
        }
        const _bind$49 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$26, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$50 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__9(_cont_param$5, bindings$11, v_shot$10, v_unexpected$11, v_errors$11, v_page$10, v_preview$10, v_kind$8, _$10, _bind$46, _bind$45, _cont$9, _err_cont$10));
            let _bind$51;
            if (_bind$50.$tag === 1) {
              const _ok = _bind$50;
              _bind$51 = _ok._0;
            } else {
              const _err$2 = _bind$50;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$51 === undefined) {
              return;
            } else {
              const _Some = _bind$51;
              const _payload = _Some;
              _cont$9(_payload);
              return;
            }
          }
          _err_cont$10(_err);
        }, _err_cont$10);
        let _tmp$27;
        if (_bind$49.$tag === 1) {
          const _ok = _bind$49;
          _tmp$27 = _ok._0;
        } else {
          return _bind$49;
        }
        const _tmp$28 = _tmp$27;
        if (_tmp$28.$tag === 1) {
          const _Some = _tmp$28;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS708State__9(_payload, bindings$11, v_shot$10, v_unexpected$11, v_errors$11, v_page$10, v_preview$10, v_kind$8, _$10, _bind$46, _bind$45, _cont$9, _err_cont$10);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 11: {
        const _State_11 = _state$2;
        const _arg$8 = _State_11._12;
        const _arg$9 = _State_11._11;
        const _err_cont$11 = _State_11._10;
        const v_red = _State_11._9;
        const v_preview$11 = _State_11._8;
        const v_page$11 = _State_11._7;
        const v_workers = _State_11._6;
        const v_errors$12 = _State_11._5;
        const v_unexpected$12 = _State_11._4;
        const v_shot$11 = _State_11._3;
        const v_asset = _State_11._2;
        const bindings$12 = _State_11._1;
        const _cont_param$5 = _State_11._0;
        const _bind$50 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_arg$8, [_cont_param$5]);
        let _tmp$29;
        if (_bind$50.$tag === 1) {
          const _ok = _bind$50;
          _tmp$29 = _ok._0;
        } else {
          return _bind$50;
        }
        const _bind$51 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$9, "equal", [_tmp$29, v_red]);
        if (_bind$51.$tag === 1) {
          const _ok = _bind$51;
          _ok._0;
        } else {
          return _bind$51;
        }
        const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$12, "assert");
        const _bind$52 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_workers, "sort", []);
        let _tmp$31;
        if (_bind$52.$tag === 1) {
          const _ok = _bind$52;
          _tmp$31 = _ok._0;
        } else {
          return _bind$52;
        }
        const _tmp$32 = _tmp$31;
        const _tmp$33 = v_asset.val;
        const _p$13 = "moonleaf-pdf-worker";
        const _bind$53 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$33, [_p$13]);
        let _tmp$34;
        if (_bind$53.$tag === 1) {
          const _ok = _bind$53;
          _tmp$34 = _ok._0;
        } else {
          return _bind$53;
        }
        const _tmp$35 = _tmp$34;
        const _tmp$36 = v_asset.val;
        const _p$14 = "moonleaf-word-worker";
        const _bind$54 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$36, [_p$14]);
        let _tmp$37;
        if (_bind$54.$tag === 1) {
          const _ok = _bind$54;
          _tmp$37 = _ok._0;
        } else {
          return _bind$54;
        }
        const _bind$55 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$35, _tmp$37]), "sort", []);
        let _tmp$38;
        if (_bind$55.$tag === 1) {
          const _ok = _bind$55;
          _tmp$38 = _ok._0;
        } else {
          return _bind$55;
        }
        const _bind$56 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$30, "deepEqual", [_tmp$32, _tmp$38]);
        if (_bind$56.$tag === 1) {
          const _ok = _bind$56;
          _ok._0;
        } else {
          return _bind$56;
        }
        const _p$15 = "truetype";
        const _p$16 = "graphics";
        const _bind$57 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$15, _p$16]));
        const _bind$58 = _bind$57.len;
        const _bind$59 = _bind$57.buf;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709_2afor__1(0, bindings$12, v_shot$11, v_unexpected$12, v_errors$12, v_page$11, v_preview$11, _bind$58, _bind$59, _err_cont$11);
        continue _L;
      }
      case 12: {
        const _State_12 = _state$2;
        const _err_cont$12 = _State_12._12;
        const _cont$10 = _State_12._11;
        const v_red$2 = _State_12._10;
        const v_first = _State_12._9;
        const v_preview$12 = _State_12._8;
        const v_page$12 = _State_12._7;
        const v_workers$2 = _State_12._6;
        const v_errors$13 = _State_12._5;
        const v_unexpected$13 = _State_12._4;
        const v_shot$12 = _State_12._3;
        const v_asset$2 = _State_12._2;
        const bindings$13 = _State_12._1;
        const _arg$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$13, "assert");
        const _arg$11 = _M0FP36vectie14moondesk_2dweb6bridge6global("Number");
        const _p$17 = "data-red";
        const _bind$60 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_first, "getAttribute", [_p$17]);
        let _tmp$39;
        if (_bind$60.$tag === 1) {
          const _ok = _bind$60;
          _tmp$39 = _ok._0;
        } else {
          return _bind$60;
        }
        const _bind$61 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$39, (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$62 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__11(_cont_param$6, bindings$13, v_asset$2, v_shot$12, v_unexpected$13, v_errors$13, v_workers$2, v_page$12, v_preview$12, v_red$2, _err_cont$12, _arg$10, _arg$11));
            let _bind$63;
            if (_bind$62.$tag === 1) {
              const _ok = _bind$62;
              _bind$63 = _ok._0;
            } else {
              const _err$2 = _bind$62;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$63 === undefined) {
              return;
            } else {
              const _Some = _bind$63;
              const _payload = _Some;
              _cont$10(_payload);
              return;
            }
          }
          _err_cont$12(_err);
        }, _err_cont$12);
        let _tmp$40;
        if (_bind$61.$tag === 1) {
          const _ok = _bind$61;
          _tmp$40 = _ok._0;
        } else {
          return _bind$61;
        }
        const _tmp$41 = _tmp$40;
        if (_tmp$41.$tag === 1) {
          const _Some = _tmp$41;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__11(_payload, bindings$13, v_asset$2, v_shot$12, v_unexpected$13, v_errors$13, v_workers$2, v_page$12, v_preview$12, v_red$2, _err_cont$12, _arg$10, _arg$11);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 13: {
        const _State_13 = _state$2;
        const _err_cont$13 = _State_13._12;
        const _cont$11 = _State_13._11;
        const v_red$3 = _State_13._10;
        const v_first$2 = _State_13._9;
        const v_preview$13 = _State_13._8;
        const v_page$13 = _State_13._7;
        const v_workers$3 = _State_13._6;
        const v_errors$14 = _State_13._5;
        const v_unexpected$14 = _State_13._4;
        const v_shot$13 = _State_13._3;
        const v_asset$3 = _State_13._2;
        const bindings$14 = _State_13._1;
        const _bind$62 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_first$2, "waitFor", []);
        let _tmp$42;
        if (_bind$62.$tag === 1) {
          const _ok = _bind$62;
          _tmp$42 = _ok._0;
        } else {
          return _bind$62;
        }
        const _bind$63 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$42, (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$64 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__12(_cont_param$6, bindings$14, v_asset$3, v_shot$13, v_unexpected$14, v_errors$14, v_workers$3, v_page$13, v_preview$13, v_first$2, v_red$3, _cont$11, _err_cont$13));
            let _bind$65;
            if (_bind$64.$tag === 1) {
              const _ok = _bind$64;
              _bind$65 = _ok._0;
            } else {
              const _err$2 = _bind$64;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$65 === undefined) {
              return;
            } else {
              const _Some = _bind$65;
              const _payload = _Some;
              _cont$11(_payload);
              return;
            }
          }
          _err_cont$13(_err);
        }, _err_cont$13);
        let _tmp$43;
        if (_bind$63.$tag === 1) {
          const _ok = _bind$63;
          _tmp$43 = _ok._0;
        } else {
          return _bind$63;
        }
        const _tmp$44 = _tmp$43;
        if (_tmp$44.$tag === 1) {
          const _Some = _tmp$44;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__12(_payload, bindings$14, v_asset$3, v_shot$13, v_unexpected$14, v_errors$14, v_workers$3, v_page$13, v_preview$13, v_first$2, v_red$3, _cont$11, _err_cont$13);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 14: {
        const _State_14 = _state$2;
        const _err_cont$14 = _State_14._12;
        const _cont$12 = _State_14._11;
        const v_red$4 = _State_14._10;
        const v_first$3 = _State_14._9;
        const v_preview$14 = _State_14._8;
        const v_page$14 = _State_14._7;
        const v_workers$4 = _State_14._6;
        const v_errors$15 = _State_14._5;
        const v_unexpected$15 = _State_14._4;
        const v_shot$14 = _State_14._3;
        const v_asset$4 = _State_14._2;
        const bindings$15 = _State_14._1;
        const _p$18 = "button";
        const _p$19 = "Previous page";
        const _bind$64 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_preview$14, "getByRole", [_p$18, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$19 }], 1))]);
        let _tmp$45;
        if (_bind$64.$tag === 1) {
          const _ok = _bind$64;
          _tmp$45 = _ok._0;
        } else {
          return _bind$64;
        }
        const _bind$65 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$45, "click", []);
        let _tmp$46;
        if (_bind$65.$tag === 1) {
          const _ok = _bind$65;
          _tmp$46 = _ok._0;
        } else {
          return _bind$65;
        }
        const _bind$66 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$46, (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$67 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__13(_cont_param$6, bindings$15, v_asset$4, v_shot$14, v_unexpected$15, v_errors$15, v_workers$4, v_page$14, v_preview$14, v_first$3, v_red$4, _cont$12, _err_cont$14));
            let _bind$68;
            if (_bind$67.$tag === 1) {
              const _ok = _bind$67;
              _bind$68 = _ok._0;
            } else {
              const _err$2 = _bind$67;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$68 === undefined) {
              return;
            } else {
              const _Some = _bind$68;
              const _payload = _Some;
              _cont$12(_payload);
              return;
            }
          }
          _err_cont$14(_err);
        }, _err_cont$14);
        let _tmp$47;
        if (_bind$66.$tag === 1) {
          const _ok = _bind$66;
          _tmp$47 = _ok._0;
        } else {
          return _bind$66;
        }
        const _tmp$48 = _tmp$47;
        if (_tmp$48.$tag === 1) {
          const _Some = _tmp$48;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__13(_payload, bindings$15, v_asset$4, v_shot$14, v_unexpected$15, v_errors$15, v_workers$4, v_page$14, v_preview$14, v_first$3, v_red$4, _cont$12, _err_cont$14);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 15: {
        const _State_15 = _state$2;
        const _arg$12 = _State_15._13;
        const _err_cont$15 = _State_15._12;
        const _cont$13 = _State_15._11;
        const v_red$5 = _State_15._10;
        const v_first$4 = _State_15._9;
        const v_preview$15 = _State_15._8;
        const v_page$15 = _State_15._7;
        const v_workers$5 = _State_15._6;
        const v_errors$16 = _State_15._5;
        const v_unexpected$16 = _State_15._4;
        const v_shot$15 = _State_15._3;
        const v_asset$5 = _State_15._2;
        const bindings$16 = _State_15._1;
        const _cont_param$6 = _State_15._0;
        const _p$20 = "0";
        const _bind$67 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$12, "equal", [_cont_param$6, _p$20]);
        if (_bind$67.$tag === 1) {
          const _ok = _bind$67;
          _ok._0;
        } else {
          return _bind$67;
        }
        const _p$21 = "moonleaf-pdf-2";
        const _bind$68 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_shot$15, [_p$21]);
        let _tmp$49;
        if (_bind$68.$tag === 1) {
          const _ok = _bind$68;
          _tmp$49 = _ok._0;
        } else {
          return _bind$68;
        }
        const _bind$69 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_preview$15, "screenshot", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "path", _1: _tmp$49 }], 1))]);
        let _tmp$50;
        if (_bind$69.$tag === 1) {
          const _ok = _bind$69;
          _tmp$50 = _ok._0;
        } else {
          return _bind$69;
        }
        const _bind$70 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$50, (_cont_param$7) => {
          let _err;
          _L$2: {
            const _bind$71 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__14(_cont_param$7, bindings$16, v_asset$5, v_shot$15, v_unexpected$16, v_errors$16, v_workers$5, v_page$15, v_preview$15, v_first$4, v_red$5, _cont$13, _err_cont$15));
            let _bind$72;
            if (_bind$71.$tag === 1) {
              const _ok = _bind$71;
              _bind$72 = _ok._0;
            } else {
              const _err$2 = _bind$71;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$72 === undefined) {
              return;
            } else {
              const _Some = _bind$72;
              const _payload = _Some;
              _cont$13(_payload);
              return;
            }
          }
          _err_cont$15(_err);
        }, _err_cont$15);
        let _tmp$51;
        if (_bind$70.$tag === 1) {
          const _ok = _bind$70;
          _tmp$51 = _ok._0;
        } else {
          return _bind$70;
        }
        const _tmp$52 = _tmp$51;
        if (_tmp$52.$tag === 1) {
          const _Some = _tmp$52;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__14(_payload, bindings$16, v_asset$5, v_shot$15, v_unexpected$16, v_errors$16, v_workers$5, v_page$15, v_preview$15, v_first$4, v_red$5, _cont$13, _err_cont$15);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 16: {
        const _State_16 = _state$2;
        const _arg$13 = _State_16._15;
        const _arg$14 = _State_16._14;
        const _err_cont$16 = _State_16._13;
        const _cont$14 = _State_16._12;
        const v_second = _State_16._11;
        const v_red$6 = _State_16._10;
        const v_first$5 = _State_16._9;
        const v_preview$16 = _State_16._8;
        const v_page$16 = _State_16._7;
        const v_workers$6 = _State_16._6;
        const v_errors$17 = _State_16._5;
        const v_unexpected$17 = _State_16._4;
        const v_shot$16 = _State_16._3;
        const v_asset$6 = _State_16._2;
        const bindings$17 = _State_16._1;
        const _cont_param$7 = _State_16._0;
        const _bind$71 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_arg$13, [_cont_param$7]);
        let _tmp$53;
        if (_bind$71.$tag === 1) {
          const _ok = _bind$71;
          _tmp$53 = _ok._0;
        } else {
          return _bind$71;
        }
        const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_tmp$53, 1000, ">");
        const _bind$72 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$14, "ok", [_p$22]);
        if (_bind$72.$tag === 1) {
          const _ok = _bind$72;
          _ok._0;
        } else {
          return _bind$72;
        }
        const _arg$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$17, "assert");
        const _p$23 = "data-red";
        const _bind$73 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_second, "getAttribute", [_p$23]);
        let _tmp$54;
        if (_bind$73.$tag === 1) {
          const _ok = _bind$73;
          _tmp$54 = _ok._0;
        } else {
          return _bind$73;
        }
        const _bind$74 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$54, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$75 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__15(_cont_param$8, bindings$17, v_asset$6, v_shot$16, v_unexpected$17, v_errors$17, v_workers$6, v_page$16, v_preview$16, v_first$5, v_red$6, _cont$14, _err_cont$16, _arg$15));
            let _bind$76;
            if (_bind$75.$tag === 1) {
              const _ok = _bind$75;
              _bind$76 = _ok._0;
            } else {
              const _err$2 = _bind$75;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$76 === undefined) {
              return;
            } else {
              const _Some = _bind$76;
              const _payload = _Some;
              _cont$14(_payload);
              return;
            }
          }
          _err_cont$16(_err);
        }, _err_cont$16);
        let _tmp$55;
        if (_bind$74.$tag === 1) {
          const _ok = _bind$74;
          _tmp$55 = _ok._0;
        } else {
          return _bind$74;
        }
        const _tmp$56 = _tmp$55;
        if (_tmp$56.$tag === 1) {
          const _Some = _tmp$56;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__15(_payload, bindings$17, v_asset$6, v_shot$16, v_unexpected$17, v_errors$17, v_workers$6, v_page$16, v_preview$16, v_first$5, v_red$6, _cont$14, _err_cont$16, _arg$15);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 17: {
        const _State_17 = _state$2;
        const _arg$16 = _State_17._14;
        const _err_cont$17 = _State_17._13;
        const _cont$15 = _State_17._12;
        const v_second$2 = _State_17._11;
        const v_red$7 = _State_17._10;
        const v_first$6 = _State_17._9;
        const v_preview$17 = _State_17._8;
        const v_page$17 = _State_17._7;
        const v_workers$7 = _State_17._6;
        const v_errors$18 = _State_17._5;
        const v_unexpected$18 = _State_17._4;
        const v_shot$17 = _State_17._3;
        const v_asset$7 = _State_17._2;
        const bindings$18 = _State_17._1;
        const _cont_param$8 = _State_17._0;
        const _bind$75 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$16, "ok", [_cont_param$8]);
        if (_bind$75.$tag === 1) {
          const _ok = _bind$75;
          _ok._0;
        } else {
          return _bind$75;
        }
        const _arg$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$18, "assert");
        const _arg$18 = _M0FP36vectie14moondesk_2dweb6bridge6global("Number");
        const _p$24 = "data-black";
        const _bind$76 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_second$2, "getAttribute", [_p$24]);
        let _tmp$57;
        if (_bind$76.$tag === 1) {
          const _ok = _bind$76;
          _tmp$57 = _ok._0;
        } else {
          return _bind$76;
        }
        const _bind$77 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$57, (_cont_param$9) => {
          let _err;
          _L$2: {
            const _bind$78 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__16(_cont_param$9, bindings$18, v_asset$7, v_shot$17, v_unexpected$18, v_errors$18, v_workers$7, v_page$17, v_preview$17, v_first$6, v_red$7, v_second$2, _cont$15, _err_cont$17, _arg$17, _arg$18));
            let _bind$79;
            if (_bind$78.$tag === 1) {
              const _ok = _bind$78;
              _bind$79 = _ok._0;
            } else {
              const _err$2 = _bind$78;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$79 === undefined) {
              return;
            } else {
              const _Some = _bind$79;
              const _payload = _Some;
              _cont$15(_payload);
              return;
            }
          }
          _err_cont$17(_err);
        }, _err_cont$17);
        let _tmp$58;
        if (_bind$77.$tag === 1) {
          const _ok = _bind$77;
          _tmp$58 = _ok._0;
        } else {
          return _bind$77;
        }
        const _tmp$59 = _tmp$58;
        if (_tmp$59.$tag === 1) {
          const _Some = _tmp$59;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__16(_payload, bindings$18, v_asset$7, v_shot$17, v_unexpected$18, v_errors$18, v_workers$7, v_page$17, v_preview$17, v_first$6, v_red$7, v_second$2, _cont$15, _err_cont$17, _arg$17, _arg$18);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 18: {
        const _State_18 = _state$2;
        const _err_cont$18 = _State_18._14;
        const _cont$16 = _State_18._13;
        const v_second$3 = _State_18._12;
        const v_next = _State_18._11;
        const v_red$8 = _State_18._10;
        const v_first$7 = _State_18._9;
        const v_preview$18 = _State_18._8;
        const v_page$18 = _State_18._7;
        const v_workers$8 = _State_18._6;
        const v_errors$19 = _State_18._5;
        const v_unexpected$19 = _State_18._4;
        const v_shot$18 = _State_18._3;
        const v_asset$8 = _State_18._2;
        const bindings$19 = _State_18._1;
        const _arg$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$19, "assert");
        const _bind$78 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_next, "isDisabled", []);
        let _tmp$60;
        if (_bind$78.$tag === 1) {
          const _ok = _bind$78;
          _tmp$60 = _ok._0;
        } else {
          return _bind$78;
        }
        const _bind$79 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$60, (_cont_param$9) => {
          let _err;
          _L$2: {
            const _bind$80 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__17(_cont_param$9, bindings$19, v_asset$8, v_shot$18, v_unexpected$19, v_errors$19, v_workers$8, v_page$18, v_preview$18, v_first$7, v_red$8, v_second$3, _cont$16, _err_cont$18, _arg$19));
            let _bind$81;
            if (_bind$80.$tag === 1) {
              const _ok = _bind$80;
              _bind$81 = _ok._0;
            } else {
              const _err$2 = _bind$80;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$81 === undefined) {
              return;
            } else {
              const _Some = _bind$81;
              const _payload = _Some;
              _cont$16(_payload);
              return;
            }
          }
          _err_cont$18(_err);
        }, _err_cont$18);
        let _tmp$61;
        if (_bind$79.$tag === 1) {
          const _ok = _bind$79;
          _tmp$61 = _ok._0;
        } else {
          return _bind$79;
        }
        const _tmp$62 = _tmp$61;
        if (_tmp$62.$tag === 1) {
          const _Some = _tmp$62;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__17(_payload, bindings$19, v_asset$8, v_shot$18, v_unexpected$19, v_errors$19, v_workers$8, v_page$18, v_preview$18, v_first$7, v_red$8, v_second$3, _cont$16, _err_cont$18, _arg$19);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 19: {
        const _State_19 = _state$2;
        const _err_cont$19 = _State_19._13;
        const _cont$17 = _State_19._12;
        const v_next$2 = _State_19._11;
        const v_red$9 = _State_19._10;
        const v_first$8 = _State_19._9;
        const v_preview$19 = _State_19._8;
        const v_page$19 = _State_19._7;
        const v_workers$9 = _State_19._6;
        const v_errors$20 = _State_19._5;
        const v_unexpected$20 = _State_19._4;
        const v_shot$19 = _State_19._3;
        const v_asset$9 = _State_19._2;
        const bindings$20 = _State_19._1;
        const _p$25 = "canvas[aria-label=\"Page 2 of 2\"][data-black]";
        const _bind$80 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_preview$19, "locator", [_p$25]);
        let v_second$4;
        if (_bind$80.$tag === 1) {
          const _ok = _bind$80;
          v_second$4 = _ok._0;
        } else {
          return _bind$80;
        }
        const _bind$81 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_second$4, "waitFor", []);
        let _tmp$63;
        if (_bind$81.$tag === 1) {
          const _ok = _bind$81;
          _tmp$63 = _ok._0;
        } else {
          return _bind$81;
        }
        const _bind$82 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$63, (_cont_param$9) => {
          let _err;
          _L$2: {
            const _bind$83 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__18(_cont_param$9, bindings$20, v_asset$9, v_shot$19, v_unexpected$20, v_errors$20, v_workers$9, v_page$19, v_preview$19, v_first$8, v_red$9, v_next$2, v_second$4, _cont$17, _err_cont$19));
            let _bind$84;
            if (_bind$83.$tag === 1) {
              const _ok = _bind$83;
              _bind$84 = _ok._0;
            } else {
              const _err$2 = _bind$83;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$84 === undefined) {
              return;
            } else {
              const _Some = _bind$84;
              const _payload = _Some;
              _cont$17(_payload);
              return;
            }
          }
          _err_cont$19(_err);
        }, _err_cont$19);
        let _tmp$64;
        if (_bind$82.$tag === 1) {
          const _ok = _bind$82;
          _tmp$64 = _ok._0;
        } else {
          return _bind$82;
        }
        const _tmp$65 = _tmp$64;
        if (_tmp$65.$tag === 1) {
          const _Some = _tmp$65;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__18(_payload, bindings$20, v_asset$9, v_shot$19, v_unexpected$20, v_errors$20, v_workers$9, v_page$19, v_preview$19, v_first$8, v_red$9, v_next$2, v_second$4, _cont$17, _err_cont$19);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 20: {
        const _State_20 = _state$2;
        const _err_cont$20 = _State_20._12;
        const _cont$18 = _State_20._11;
        const v_red$10 = _State_20._10;
        const v_first$9 = _State_20._9;
        const v_preview$20 = _State_20._8;
        const v_page$20 = _State_20._7;
        const v_workers$10 = _State_20._6;
        const v_errors$21 = _State_20._5;
        const v_unexpected$21 = _State_20._4;
        const v_shot$20 = _State_20._3;
        const v_asset$10 = _State_20._2;
        const bindings$21 = _State_20._1;
        const _p$26 = "button";
        const _p$27 = "Next page";
        const _bind$83 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_preview$20, "getByRole", [_p$26, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$27 }], 1))]);
        let v_next$3;
        if (_bind$83.$tag === 1) {
          const _ok = _bind$83;
          v_next$3 = _ok._0;
        } else {
          return _bind$83;
        }
        const _bind$84 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_next$3, "click", []);
        let _tmp$66;
        if (_bind$84.$tag === 1) {
          const _ok = _bind$84;
          _tmp$66 = _ok._0;
        } else {
          return _bind$84;
        }
        const _bind$85 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$66, (_cont_param$9) => {
          let _err;
          _L$2: {
            const _bind$86 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__19(_cont_param$9, bindings$21, v_asset$10, v_shot$20, v_unexpected$21, v_errors$21, v_workers$10, v_page$20, v_preview$20, v_first$9, v_red$10, v_next$3, _cont$18, _err_cont$20));
            let _bind$87;
            if (_bind$86.$tag === 1) {
              const _ok = _bind$86;
              _bind$87 = _ok._0;
            } else {
              const _err$2 = _bind$86;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$87 === undefined) {
              return;
            } else {
              const _Some = _bind$87;
              const _payload = _Some;
              _cont$18(_payload);
              return;
            }
          }
          _err_cont$20(_err);
        }, _err_cont$20);
        let _tmp$67;
        if (_bind$85.$tag === 1) {
          const _ok = _bind$85;
          _tmp$67 = _ok._0;
        } else {
          return _bind$85;
        }
        const _tmp$68 = _tmp$67;
        if (_tmp$68.$tag === 1) {
          const _Some = _tmp$68;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__19(_payload, bindings$21, v_asset$10, v_shot$20, v_unexpected$21, v_errors$21, v_workers$10, v_page$20, v_preview$20, v_first$9, v_red$10, v_next$3, _cont$18, _err_cont$20);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 21: {
        const _State_21 = _state$2;
        const _err_cont$21 = _State_21._12;
        const _cont$19 = _State_21._11;
        const v_red$11 = _State_21._10;
        const v_first$10 = _State_21._9;
        const v_preview$21 = _State_21._8;
        const v_page$21 = _State_21._7;
        const v_workers$11 = _State_21._6;
        const v_errors$22 = _State_21._5;
        const v_unexpected$22 = _State_21._4;
        const v_shot$21 = _State_21._3;
        const v_asset$11 = _State_21._2;
        const bindings$22 = _State_21._1;
        const _p$28 = "button";
        const _p$29 = "Fit to width";
        const _bind$86 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_preview$21, "getByRole", [_p$28, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$29 }], 1))]);
        let _tmp$69;
        if (_bind$86.$tag === 1) {
          const _ok = _bind$86;
          _tmp$69 = _ok._0;
        } else {
          return _bind$86;
        }
        const _bind$87 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$69, "click", []);
        let _tmp$70;
        if (_bind$87.$tag === 1) {
          const _ok = _bind$87;
          _tmp$70 = _ok._0;
        } else {
          return _bind$87;
        }
        const _bind$88 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$70, (_cont_param$9) => {
          let _err;
          _L$2: {
            const _bind$89 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__20(_cont_param$9, bindings$22, v_asset$11, v_shot$21, v_unexpected$22, v_errors$22, v_workers$11, v_page$21, v_preview$21, v_first$10, v_red$11, _cont$19, _err_cont$21));
            let _bind$90;
            if (_bind$89.$tag === 1) {
              const _ok = _bind$89;
              _bind$90 = _ok._0;
            } else {
              const _err$2 = _bind$89;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$90 === undefined) {
              return;
            } else {
              const _Some = _bind$90;
              const _payload = _Some;
              _cont$19(_payload);
              return;
            }
          }
          _err_cont$21(_err);
        }, _err_cont$21);
        let _tmp$71;
        if (_bind$88.$tag === 1) {
          const _ok = _bind$88;
          _tmp$71 = _ok._0;
        } else {
          return _bind$88;
        }
        const _tmp$72 = _tmp$71;
        if (_tmp$72.$tag === 1) {
          const _Some = _tmp$72;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__20(_payload, bindings$22, v_asset$11, v_shot$21, v_unexpected$22, v_errors$22, v_workers$11, v_page$21, v_preview$21, v_first$10, v_red$11, _cont$19, _err_cont$21);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 22: {
        const _State_22 = _state$2;
        const _err_cont$22 = _State_22._12;
        const _cont$20 = _State_22._11;
        const v_red$12 = _State_22._10;
        const v_first$11 = _State_22._9;
        const v_preview$22 = _State_22._8;
        const v_page$22 = _State_22._7;
        const v_workers$12 = _State_22._6;
        const v_errors$23 = _State_22._5;
        const v_unexpected$23 = _State_22._4;
        const v_shot$22 = _State_22._3;
        const v_asset$12 = _State_22._2;
        const bindings$23 = _State_22._1;
        const _p$30 = "button";
        const _p$31 = "Actual size";
        const _bind$89 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_preview$22, "getByRole", [_p$30, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$31 }], 1))]);
        let _tmp$73;
        if (_bind$89.$tag === 1) {
          const _ok = _bind$89;
          _tmp$73 = _ok._0;
        } else {
          return _bind$89;
        }
        const _bind$90 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$73, "click", []);
        let _tmp$74;
        if (_bind$90.$tag === 1) {
          const _ok = _bind$90;
          _tmp$74 = _ok._0;
        } else {
          return _bind$90;
        }
        const _bind$91 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$74, (_cont_param$9) => {
          let _err;
          _L$2: {
            const _bind$92 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__21(_cont_param$9, bindings$23, v_asset$12, v_shot$22, v_unexpected$23, v_errors$23, v_workers$12, v_page$22, v_preview$22, v_first$11, v_red$12, _cont$20, _err_cont$22));
            let _bind$93;
            if (_bind$92.$tag === 1) {
              const _ok = _bind$92;
              _bind$93 = _ok._0;
            } else {
              const _err$2 = _bind$92;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$93 === undefined) {
              return;
            } else {
              const _Some = _bind$93;
              const _payload = _Some;
              _cont$20(_payload);
              return;
            }
          }
          _err_cont$22(_err);
        }, _err_cont$22);
        let _tmp$75;
        if (_bind$91.$tag === 1) {
          const _ok = _bind$91;
          _tmp$75 = _ok._0;
        } else {
          return _bind$91;
        }
        const _tmp$76 = _tmp$75;
        if (_tmp$76.$tag === 1) {
          const _Some = _tmp$76;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__21(_payload, bindings$23, v_asset$12, v_shot$22, v_unexpected$23, v_errors$23, v_workers$12, v_page$22, v_preview$22, v_first$11, v_red$12, _cont$20, _err_cont$22);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 23: {
        const _State_23 = _state$2;
        const _arg$20 = _State_23._15;
        const _err_cont$23 = _State_23._14;
        const _cont$21 = _State_23._13;
        const v_black = _State_23._12;
        const v_red$13 = _State_23._11;
        const v_first$12 = _State_23._10;
        const v_preview$23 = _State_23._9;
        const v_page$23 = _State_23._8;
        const v_workers$13 = _State_23._7;
        const v_errors$24 = _State_23._6;
        const v_unexpected$24 = _State_23._5;
        const v_t = _State_23._4;
        const v_shot$23 = _State_23._3;
        const v_asset$13 = _State_23._2;
        const bindings$24 = _State_23._1;
        const _cont_param$9 = _State_23._0;
        const _bind$92 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$20, "equal", [_cont_param$9, _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
        if (_bind$92.$tag === 1) {
          const _ok = _bind$92;
          _ok._0;
        } else {
          return _bind$92;
        }
        const _p$32 = "page 1 pixels, red ";
        const _tmp$77 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$32, v_red$13);
        const _p$33 = ", dark ";
        const _bind$93 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_t, "diagnostic", [_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$77, _p$33), v_black)]);
        if (_bind$93.$tag === 1) {
          const _ok = _bind$93;
          _ok._0;
        } else {
          return _bind$93;
        }
        const _p$34 = "moonleaf-pdf";
        const _bind$94 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_shot$23, [_p$34]);
        let _tmp$78;
        if (_bind$94.$tag === 1) {
          const _ok = _bind$94;
          _tmp$78 = _ok._0;
        } else {
          return _bind$94;
        }
        const _bind$95 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_preview$23, "screenshot", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "path", _1: _tmp$78 }], 1))]);
        let _tmp$79;
        if (_bind$95.$tag === 1) {
          const _ok = _bind$95;
          _tmp$79 = _ok._0;
        } else {
          return _bind$95;
        }
        const _bind$96 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$79, (_cont_param$10) => {
          let _err;
          _L$2: {
            const _bind$97 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__22(_cont_param$10, bindings$24, v_asset$13, v_shot$23, v_unexpected$24, v_errors$24, v_workers$13, v_page$23, v_preview$23, v_first$12, v_red$13, _cont$21, _err_cont$23));
            let _bind$98;
            if (_bind$97.$tag === 1) {
              const _ok = _bind$97;
              _bind$98 = _ok._0;
            } else {
              const _err$2 = _bind$97;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$98 === undefined) {
              return;
            } else {
              const _Some = _bind$98;
              const _payload = _Some;
              _cont$21(_payload);
              return;
            }
          }
          _err_cont$23(_err);
        }, _err_cont$23);
        let _tmp$80;
        if (_bind$96.$tag === 1) {
          const _ok = _bind$96;
          _tmp$80 = _ok._0;
        } else {
          return _bind$96;
        }
        const _tmp$81 = _tmp$80;
        if (_tmp$81.$tag === 1) {
          const _Some = _tmp$81;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__22(_payload, bindings$24, v_asset$13, v_shot$23, v_unexpected$24, v_errors$24, v_workers$13, v_page$23, v_preview$23, v_first$12, v_red$13, _cont$21, _err_cont$23);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 24: {
        const _State_24 = _state$2;
        const _arg$21 = _State_24._14;
        const _err_cont$24 = _State_24._13;
        const _cont$22 = _State_24._12;
        const v_red$14 = _State_24._11;
        const v_first$13 = _State_24._10;
        const v_preview$24 = _State_24._9;
        const v_page$24 = _State_24._8;
        const v_workers$14 = _State_24._7;
        const v_errors$25 = _State_24._6;
        const v_unexpected$25 = _State_24._5;
        const v_t$2 = _State_24._4;
        const v_shot$24 = _State_24._3;
        const v_asset$14 = _State_24._2;
        const bindings$25 = _State_24._1;
        const _cont_param$10 = _State_24._0;
        const _bind$97 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_arg$21, [_cont_param$10]);
        let v_black$2;
        if (_bind$97.$tag === 1) {
          const _ok = _bind$97;
          v_black$2 = _ok._0;
        } else {
          return _bind$97;
        }
        const _tmp$82 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$25, "assert");
        const _p$35 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_red$14, 20, ">");
        const _bind$98 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$82, "ok", [_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$35, () => {
          const _p$36 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_black$2, 2000, ">");
          return _p$36;
        })]);
        if (_bind$98.$tag === 1) {
          const _ok = _bind$98;
          _ok._0;
        } else {
          return _bind$98;
        }
        const _arg$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$25, "assert");
        const _p$36 = "data-system-fonts";
        const _bind$99 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_first$13, "getAttribute", [_p$36]);
        let _tmp$83;
        if (_bind$99.$tag === 1) {
          const _ok = _bind$99;
          _tmp$83 = _ok._0;
        } else {
          return _bind$99;
        }
        const _bind$100 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$83, (_cont_param$11) => {
          let _err;
          _L$2: {
            const _bind$101 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__23(_cont_param$11, bindings$25, v_asset$14, v_shot$24, v_t$2, v_unexpected$25, v_errors$25, v_workers$14, v_page$24, v_preview$24, v_first$13, v_red$14, v_black$2, _cont$22, _err_cont$24, _arg$22));
            let _bind$102;
            if (_bind$101.$tag === 1) {
              const _ok = _bind$101;
              _bind$102 = _ok._0;
            } else {
              const _err$2 = _bind$101;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$102 === undefined) {
              return;
            } else {
              const _Some = _bind$102;
              const _payload = _Some;
              _cont$22(_payload);
              return;
            }
          }
          _err_cont$24(_err);
        }, _err_cont$24);
        let _tmp$84;
        if (_bind$100.$tag === 1) {
          const _ok = _bind$100;
          _tmp$84 = _ok._0;
        } else {
          return _bind$100;
        }
        const _tmp$85 = _tmp$84;
        if (_tmp$85.$tag === 1) {
          const _Some = _tmp$85;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__23(_payload, bindings$25, v_asset$14, v_shot$24, v_t$2, v_unexpected$25, v_errors$25, v_workers$14, v_page$24, v_preview$24, v_first$13, v_red$14, v_black$2, _cont$22, _err_cont$24, _arg$22);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 25: {
        const _State_25 = _state$2;
        const _arg$23 = _State_25._13;
        const _err_cont$25 = _State_25._12;
        const _cont$23 = _State_25._11;
        const v_first$14 = _State_25._10;
        const v_preview$25 = _State_25._9;
        const v_page$25 = _State_25._8;
        const v_workers$15 = _State_25._7;
        const v_errors$26 = _State_25._6;
        const v_unexpected$26 = _State_25._5;
        const v_t$3 = _State_25._4;
        const v_shot$25 = _State_25._3;
        const v_asset$15 = _State_25._2;
        const bindings$26 = _State_25._1;
        const _cont_param$11 = _State_25._0;
        const _bind$101 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_arg$23, [_cont_param$11]);
        let v_red$15;
        if (_bind$101.$tag === 1) {
          const _ok = _bind$101;
          v_red$15 = _ok._0;
        } else {
          return _bind$101;
        }
        const _arg$24 = _M0FP36vectie14moondesk_2dweb6bridge6global("Number");
        const _p$37 = "data-black";
        const _bind$102 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_first$14, "getAttribute", [_p$37]);
        let _tmp$86;
        if (_bind$102.$tag === 1) {
          const _ok = _bind$102;
          _tmp$86 = _ok._0;
        } else {
          return _bind$102;
        }
        const _bind$103 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$86, (_cont_param$12) => {
          let _err;
          _L$2: {
            const _bind$104 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__24(_cont_param$12, bindings$26, v_asset$15, v_shot$25, v_t$3, v_unexpected$26, v_errors$26, v_workers$15, v_page$25, v_preview$25, v_first$14, v_red$15, _cont$23, _err_cont$25, _arg$24));
            let _bind$105;
            if (_bind$104.$tag === 1) {
              const _ok = _bind$104;
              _bind$105 = _ok._0;
            } else {
              const _err$2 = _bind$104;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$105 === undefined) {
              return;
            } else {
              const _Some = _bind$105;
              const _payload = _Some;
              _cont$23(_payload);
              return;
            }
          }
          _err_cont$25(_err);
        }, _err_cont$25);
        let _tmp$87;
        if (_bind$103.$tag === 1) {
          const _ok = _bind$103;
          _tmp$87 = _ok._0;
        } else {
          return _bind$103;
        }
        const _tmp$88 = _tmp$87;
        if (_tmp$88.$tag === 1) {
          const _Some = _tmp$88;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__24(_payload, bindings$26, v_asset$15, v_shot$25, v_t$3, v_unexpected$26, v_errors$26, v_workers$15, v_page$25, v_preview$25, v_first$14, v_red$15, _cont$23, _err_cont$25, _arg$24);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 26: {
        const _State_26 = _state$2;
        const _err_cont$26 = _State_26._12;
        const _cont$24 = _State_26._11;
        const v_first$15 = _State_26._10;
        const v_preview$26 = _State_26._9;
        const v_page$26 = _State_26._8;
        const v_workers$16 = _State_26._7;
        const v_errors$27 = _State_26._6;
        const v_unexpected$27 = _State_26._5;
        const v_t$4 = _State_26._4;
        const v_shot$26 = _State_26._3;
        const v_asset$16 = _State_26._2;
        const bindings$27 = _State_26._1;
        const _arg$25 = _M0FP36vectie14moondesk_2dweb6bridge6global("Number");
        const _p$38 = "data-red";
        const _bind$104 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_first$15, "getAttribute", [_p$38]);
        let _tmp$89;
        if (_bind$104.$tag === 1) {
          const _ok = _bind$104;
          _tmp$89 = _ok._0;
        } else {
          return _bind$104;
        }
        const _bind$105 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$89, (_cont_param$12) => {
          let _err;
          _L$2: {
            const _bind$106 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__25(_cont_param$12, bindings$27, v_asset$16, v_shot$26, v_t$4, v_unexpected$27, v_errors$27, v_workers$16, v_page$26, v_preview$26, v_first$15, _cont$24, _err_cont$26, _arg$25));
            let _bind$107;
            if (_bind$106.$tag === 1) {
              const _ok = _bind$106;
              _bind$107 = _ok._0;
            } else {
              const _err$2 = _bind$106;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$107 === undefined) {
              return;
            } else {
              const _Some = _bind$107;
              const _payload = _Some;
              _cont$24(_payload);
              return;
            }
          }
          _err_cont$26(_err);
        }, _err_cont$26);
        let _tmp$90;
        if (_bind$105.$tag === 1) {
          const _ok = _bind$105;
          _tmp$90 = _ok._0;
        } else {
          return _bind$105;
        }
        const _tmp$91 = _tmp$90;
        if (_tmp$91.$tag === 1) {
          const _Some = _tmp$91;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__25(_payload, bindings$27, v_asset$16, v_shot$26, v_t$4, v_unexpected$27, v_errors$27, v_workers$16, v_page$26, v_preview$26, v_first$15, _cont$24, _err_cont$26, _arg$25);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 27: {
        const _State_27 = _state$2;
        const _err_cont$27 = _State_27._10;
        const _cont$25 = _State_27._9;
        const v_page$27 = _State_27._8;
        const v_workers$17 = _State_27._7;
        const v_errors$28 = _State_27._6;
        const v_unexpected$28 = _State_27._5;
        const v_t$5 = _State_27._4;
        const v_shot$27 = _State_27._3;
        const v_asset$17 = _State_27._2;
        const bindings$28 = _State_27._1;
        const _p$39 = "moonstem-preview";
        const _bind$106 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_page$27, "getByTestId", [_p$39]);
        let v_preview$27;
        if (_bind$106.$tag === 1) {
          const _ok = _bind$106;
          v_preview$27 = _ok._0;
        } else {
          return _bind$106;
        }
        const _p$40 = "canvas[aria-label=\"Page 1 of 2\"][data-red]";
        const _bind$107 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_preview$27, "locator", [_p$40]);
        let v_first$16;
        if (_bind$107.$tag === 1) {
          const _ok = _bind$107;
          v_first$16 = _ok._0;
        } else {
          return _bind$107;
        }
        const _bind$108 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_first$16, "waitFor", []);
        let _tmp$92;
        if (_bind$108.$tag === 1) {
          const _ok = _bind$108;
          _tmp$92 = _ok._0;
        } else {
          return _bind$108;
        }
        const _bind$109 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$92, (_cont_param$12) => {
          let _err;
          _L$2: {
            const _bind$110 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__26(_cont_param$12, bindings$28, v_asset$17, v_shot$27, v_t$5, v_unexpected$28, v_errors$28, v_workers$17, v_page$27, v_preview$27, v_first$16, _cont$25, _err_cont$27));
            let _bind$111;
            if (_bind$110.$tag === 1) {
              const _ok = _bind$110;
              _bind$111 = _ok._0;
            } else {
              const _err$2 = _bind$110;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$111 === undefined) {
              return;
            } else {
              const _Some = _bind$111;
              const _payload = _Some;
              _cont$25(_payload);
              return;
            }
          }
          _err_cont$27(_err);
        }, _err_cont$27);
        let _tmp$93;
        if (_bind$109.$tag === 1) {
          const _ok = _bind$109;
          _tmp$93 = _ok._0;
        } else {
          return _bind$109;
        }
        const _tmp$94 = _tmp$93;
        if (_tmp$94.$tag === 1) {
          const _Some = _tmp$94;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__26(_payload, bindings$28, v_asset$17, v_shot$27, v_t$5, v_unexpected$28, v_errors$28, v_workers$17, v_page$27, v_preview$27, v_first$16, _cont$25, _err_cont$27);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 28: {
        const _State_28 = _state$2;
        const _arg$26 = _State_28._12;
        const _err_cont$28 = _State_28._11;
        const _cont$26 = _State_28._10;
        const v_word = _State_28._9;
        const v_page$28 = _State_28._8;
        const v_workers$18 = _State_28._7;
        const v_errors$29 = _State_28._6;
        const v_unexpected$29 = _State_28._5;
        const v_t$6 = _State_28._4;
        const v_shot$28 = _State_28._3;
        const v_asset$18 = _State_28._2;
        const bindings$29 = _State_28._1;
        const _cont_param$12 = _State_28._0;
        const _p$41 = "false";
        const _bind$110 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$26, "equal", [_cont_param$12, _p$41]);
        if (_bind$110.$tag === 1) {
          const _ok = _bind$110;
          _ok._0;
        } else {
          return _bind$110;
        }
        const _p$42 = "moonleaf-docx";
        const _bind$111 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_shot$28, [_p$42]);
        let _tmp$95;
        if (_bind$111.$tag === 1) {
          const _ok = _bind$111;
          _tmp$95 = _ok._0;
        } else {
          return _bind$111;
        }
        const _bind$112 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_word, "screenshot", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "path", _1: _tmp$95 }], 1))]);
        let _tmp$96;
        if (_bind$112.$tag === 1) {
          const _ok = _bind$112;
          _tmp$96 = _ok._0;
        } else {
          return _bind$112;
        }
        const _bind$113 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$96, (_cont_param$13) => {
          let _err;
          _L$2: {
            const _bind$114 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__27(_cont_param$13, bindings$29, v_asset$18, v_shot$28, v_t$6, v_unexpected$29, v_errors$29, v_workers$18, v_page$28, _cont$26, _err_cont$28));
            let _bind$115;
            if (_bind$114.$tag === 1) {
              const _ok = _bind$114;
              _bind$115 = _ok._0;
            } else {
              const _err$2 = _bind$114;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$115 === undefined) {
              return;
            } else {
              const _Some = _bind$115;
              const _payload = _Some;
              _cont$26(_payload);
              return;
            }
          }
          _err_cont$28(_err);
        }, _err_cont$28);
        let _tmp$97;
        if (_bind$113.$tag === 1) {
          const _ok = _bind$113;
          _tmp$97 = _ok._0;
        } else {
          return _bind$113;
        }
        const _tmp$98 = _tmp$97;
        if (_tmp$98.$tag === 1) {
          const _Some = _tmp$98;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__27(_payload, bindings$29, v_asset$18, v_shot$28, v_t$6, v_unexpected$29, v_errors$29, v_workers$18, v_page$28, _cont$26, _err_cont$28);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 29: {
        const _State_29 = _state$2;
        const _arg$27 = _State_29._12;
        const _err_cont$29 = _State_29._11;
        const _cont$27 = _State_29._10;
        const v_word$2 = _State_29._9;
        const v_page$29 = _State_29._8;
        const v_workers$19 = _State_29._7;
        const v_errors$30 = _State_29._6;
        const v_unexpected$30 = _State_29._5;
        const v_t$7 = _State_29._4;
        const v_shot$29 = _State_29._3;
        const v_asset$19 = _State_29._2;
        const bindings$30 = _State_29._1;
        const _cont_param$13 = _State_29._0;
        const _p$43 = "Note";
        const _bind$114 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$27, "equal", [_cont_param$13, _p$43]);
        if (_bind$114.$tag === 1) {
          const _ok = _bind$114;
          _ok._0;
        } else {
          return _bind$114;
        }
        const _arg$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$30, "assert");
        const _p$44 = "sup";
        const _bind$115 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_word$2, "locator", [_p$44]);
        let _tmp$99;
        if (_bind$115.$tag === 1) {
          const _ok = _bind$115;
          _tmp$99 = _ok._0;
        } else {
          return _bind$115;
        }
        const _tmp$100 = _tmp$99;
        const _p$45 = "contenteditable";
        const _bind$116 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$100, "getAttribute", [_p$45]);
        let _tmp$101;
        if (_bind$116.$tag === 1) {
          const _ok = _bind$116;
          _tmp$101 = _ok._0;
        } else {
          return _bind$116;
        }
        const _bind$117 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$101, (_cont_param$14) => {
          let _err;
          _L$2: {
            const _bind$118 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__28(_cont_param$14, bindings$30, v_asset$19, v_shot$29, v_t$7, v_unexpected$30, v_errors$30, v_workers$19, v_page$29, v_word$2, _cont$27, _err_cont$29, _arg$28));
            let _bind$119;
            if (_bind$118.$tag === 1) {
              const _ok = _bind$118;
              _bind$119 = _ok._0;
            } else {
              const _err$2 = _bind$118;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$119 === undefined) {
              return;
            } else {
              const _Some = _bind$119;
              const _payload = _Some;
              _cont$27(_payload);
              return;
            }
          }
          _err_cont$29(_err);
        }, _err_cont$29);
        let _tmp$102;
        if (_bind$117.$tag === 1) {
          const _ok = _bind$117;
          _tmp$102 = _ok._0;
        } else {
          return _bind$117;
        }
        const _tmp$103 = _tmp$102;
        if (_tmp$103.$tag === 1) {
          const _Some = _tmp$103;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__28(_payload, bindings$30, v_asset$19, v_shot$29, v_t$7, v_unexpected$30, v_errors$30, v_workers$19, v_page$29, v_word$2, _cont$27, _err_cont$29, _arg$28);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 30: {
        const _State_30 = _state$2;
        const _arg$29 = _State_30._12;
        const _err_cont$30 = _State_30._11;
        const _cont$28 = _State_30._10;
        const v_word$3 = _State_30._9;
        const v_page$30 = _State_30._8;
        const v_workers$20 = _State_30._7;
        const v_errors$31 = _State_30._6;
        const v_unexpected$31 = _State_30._5;
        const v_t$8 = _State_30._4;
        const v_shot$30 = _State_30._3;
        const v_asset$20 = _State_30._2;
        const bindings$31 = _State_30._1;
        const _cont_param$14 = _State_30._0;
        const _p$46 = "12";
        const _bind$118 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$29, "equal", [_cont_param$14, _p$46]);
        if (_bind$118.$tag === 1) {
          const _ok = _bind$118;
          _ok._0;
        } else {
          return _bind$118;
        }
        const _arg$30 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$31, "assert");
        const _p$47 = "ol li";
        const _bind$119 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_word$3, "locator", [_p$47]);
        let _tmp$104;
        if (_bind$119.$tag === 1) {
          const _ok = _bind$119;
          _tmp$104 = _ok._0;
        } else {
          return _bind$119;
        }
        const _bind$120 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$104, "textContent", []);
        let _tmp$105;
        if (_bind$120.$tag === 1) {
          const _ok = _bind$120;
          _tmp$105 = _ok._0;
        } else {
          return _bind$120;
        }
        const _bind$121 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$105, (_cont_param$15) => {
          let _err;
          _L$2: {
            const _bind$122 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__29(_cont_param$15, bindings$31, v_asset$20, v_shot$30, v_t$8, v_unexpected$31, v_errors$31, v_workers$20, v_page$30, v_word$3, _cont$28, _err_cont$30, _arg$30));
            let _bind$123;
            if (_bind$122.$tag === 1) {
              const _ok = _bind$122;
              _bind$123 = _ok._0;
            } else {
              const _err$2 = _bind$122;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$123 === undefined) {
              return;
            } else {
              const _Some = _bind$123;
              const _payload = _Some;
              _cont$28(_payload);
              return;
            }
          }
          _err_cont$30(_err);
        }, _err_cont$30);
        let _tmp$106;
        if (_bind$121.$tag === 1) {
          const _ok = _bind$121;
          _tmp$106 = _ok._0;
        } else {
          return _bind$121;
        }
        const _tmp$107 = _tmp$106;
        if (_tmp$107.$tag === 1) {
          const _Some = _tmp$107;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__29(_payload, bindings$31, v_asset$20, v_shot$30, v_t$8, v_unexpected$31, v_errors$31, v_workers$20, v_page$30, v_word$3, _cont$28, _err_cont$30, _arg$30);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 31: {
        const _State_31 = _state$2;
        const _arg$31 = _State_31._12;
        const _err_cont$31 = _State_31._11;
        const _cont$29 = _State_31._10;
        const v_word$4 = _State_31._9;
        const v_page$31 = _State_31._8;
        const v_workers$21 = _State_31._7;
        const v_errors$32 = _State_31._6;
        const v_unexpected$32 = _State_31._5;
        const v_t$9 = _State_31._4;
        const v_shot$31 = _State_31._3;
        const v_asset$21 = _State_31._2;
        const bindings$32 = _State_31._1;
        const _cont_param$15 = _State_31._0;
        const _bind$122 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$31, "equal", [_cont_param$15, 0]);
        if (_bind$122.$tag === 1) {
          const _ok = _bind$122;
          _ok._0;
        } else {
          return _bind$122;
        }
        const _arg$32 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$32, "assert");
        const _p$48 = "mfrac";
        const _bind$123 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_word$4, "locator", [_p$48]);
        let _tmp$108;
        if (_bind$123.$tag === 1) {
          const _ok = _bind$123;
          _tmp$108 = _ok._0;
        } else {
          return _bind$123;
        }
        const _bind$124 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$108, "textContent", []);
        let _tmp$109;
        if (_bind$124.$tag === 1) {
          const _ok = _bind$124;
          _tmp$109 = _ok._0;
        } else {
          return _bind$124;
        }
        const _bind$125 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$109, (_cont_param$16) => {
          let _err;
          _L$2: {
            const _bind$126 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__30(_cont_param$16, bindings$32, v_asset$21, v_shot$31, v_t$9, v_unexpected$32, v_errors$32, v_workers$21, v_page$31, v_word$4, _cont$29, _err_cont$31, _arg$32));
            let _bind$127;
            if (_bind$126.$tag === 1) {
              const _ok = _bind$126;
              _bind$127 = _ok._0;
            } else {
              const _err$2 = _bind$126;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$127 === undefined) {
              return;
            } else {
              const _Some = _bind$127;
              const _payload = _Some;
              _cont$29(_payload);
              return;
            }
          }
          _err_cont$31(_err);
        }, _err_cont$31);
        let _tmp$110;
        if (_bind$125.$tag === 1) {
          const _ok = _bind$125;
          _tmp$110 = _ok._0;
        } else {
          return _bind$125;
        }
        const _tmp$111 = _tmp$110;
        if (_tmp$111.$tag === 1) {
          const _Some = _tmp$111;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__30(_payload, bindings$32, v_asset$21, v_shot$31, v_t$9, v_unexpected$32, v_errors$32, v_workers$21, v_page$31, v_word$4, _cont$29, _err_cont$31, _arg$32);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 32: {
        const _State_32 = _state$2;
        const _arg$33 = _State_32._12;
        const _err_cont$32 = _State_32._11;
        const _cont$30 = _State_32._10;
        const v_word$5 = _State_32._9;
        const v_page$32 = _State_32._8;
        const v_workers$22 = _State_32._7;
        const v_errors$33 = _State_32._6;
        const v_unexpected$33 = _State_32._5;
        const v_t$10 = _State_32._4;
        const v_shot$32 = _State_32._3;
        const v_asset$22 = _State_32._2;
        const bindings$33 = _State_32._1;
        const _cont_param$16 = _State_32._0;
        const _p$49 = "Equation detail";
        const _bind$126 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$33, "equal", [_cont_param$16, _p$49]);
        if (_bind$126.$tag === 1) {
          const _ok = _bind$126;
          _ok._0;
        } else {
          return _bind$126;
        }
        const _arg$34 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$33, "assert");
        const _p$50 = "Hidden text";
        const _bind$127 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_word$5, "getByText", [_p$50]);
        let _tmp$112;
        if (_bind$127.$tag === 1) {
          const _ok = _bind$127;
          _tmp$112 = _ok._0;
        } else {
          return _bind$127;
        }
        const _bind$128 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$112, "count", []);
        let _tmp$113;
        if (_bind$128.$tag === 1) {
          const _ok = _bind$128;
          _tmp$113 = _ok._0;
        } else {
          return _bind$128;
        }
        const _bind$129 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$113, (_cont_param$17) => {
          let _err;
          _L$2: {
            const _bind$130 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__31(_cont_param$17, bindings$33, v_asset$22, v_shot$32, v_t$10, v_unexpected$33, v_errors$33, v_workers$22, v_page$32, v_word$5, _cont$30, _err_cont$32, _arg$34));
            let _bind$131;
            if (_bind$130.$tag === 1) {
              const _ok = _bind$130;
              _bind$131 = _ok._0;
            } else {
              const _err$2 = _bind$130;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$131 === undefined) {
              return;
            } else {
              const _Some = _bind$131;
              const _payload = _Some;
              _cont$30(_payload);
              return;
            }
          }
          _err_cont$32(_err);
        }, _err_cont$32);
        let _tmp$114;
        if (_bind$129.$tag === 1) {
          const _ok = _bind$129;
          _tmp$114 = _ok._0;
        } else {
          return _bind$129;
        }
        const _tmp$115 = _tmp$114;
        if (_tmp$115.$tag === 1) {
          const _Some = _tmp$115;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__31(_payload, bindings$33, v_asset$22, v_shot$32, v_t$10, v_unexpected$33, v_errors$33, v_workers$22, v_page$32, v_word$5, _cont$30, _err_cont$32, _arg$34);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 33: {
        const _State_33 = _state$2;
        const _arg$35 = _State_33._12;
        const _err_cont$33 = _State_33._11;
        const _cont$31 = _State_33._10;
        const v_word$6 = _State_33._9;
        const v_page$33 = _State_33._8;
        const v_workers$23 = _State_33._7;
        const v_errors$34 = _State_33._6;
        const v_unexpected$34 = _State_33._5;
        const v_t$11 = _State_33._4;
        const v_shot$33 = _State_33._3;
        const v_asset$23 = _State_33._2;
        const bindings$34 = _State_33._1;
        const _cont_param$17 = _State_33._0;
        const _p$51 = "172";
        const _bind$130 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$35, "equal", [_cont_param$17, _p$51]);
        if (_bind$130.$tag === 1) {
          const _ok = _bind$130;
          _ok._0;
        } else {
          return _bind$130;
        }
        const _arg$36 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$34, "assert");
        const _p$52 = "[data-marker=\"IV.a)\"]";
        const _bind$131 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_word$6, "locator", [_p$52]);
        let _tmp$116;
        if (_bind$131.$tag === 1) {
          const _ok = _bind$131;
          _tmp$116 = _ok._0;
        } else {
          return _bind$131;
        }
        const _bind$132 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$116, "textContent", []);
        let _tmp$117;
        if (_bind$132.$tag === 1) {
          const _ok = _bind$132;
          _tmp$117 = _ok._0;
        } else {
          return _bind$132;
        }
        const _bind$133 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$117, (_cont_param$18) => {
          let _err;
          _L$2: {
            const _bind$134 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__32(_cont_param$18, bindings$34, v_asset$23, v_shot$33, v_t$11, v_unexpected$34, v_errors$34, v_workers$23, v_page$33, v_word$6, _cont$31, _err_cont$33, _arg$36));
            let _bind$135;
            if (_bind$134.$tag === 1) {
              const _ok = _bind$134;
              _bind$135 = _ok._0;
            } else {
              const _err$2 = _bind$134;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$135 === undefined) {
              return;
            } else {
              const _Some = _bind$135;
              const _payload = _Some;
              _cont$31(_payload);
              return;
            }
          }
          _err_cont$33(_err);
        }, _err_cont$33);
        let _tmp$118;
        if (_bind$133.$tag === 1) {
          const _ok = _bind$133;
          _tmp$118 = _ok._0;
        } else {
          return _bind$133;
        }
        const _tmp$119 = _tmp$118;
        if (_tmp$119.$tag === 1) {
          const _Some = _tmp$119;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__32(_payload, bindings$34, v_asset$23, v_shot$33, v_t$11, v_unexpected$34, v_errors$34, v_workers$23, v_page$33, v_word$6, _cont$31, _err_cont$33, _arg$36);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 34: {
        const _State_34 = _state$2;
        const _err_cont$34 = _State_34._12;
        const _cont$32 = _State_34._11;
        const v_figure = _State_34._10;
        const v_word$7 = _State_34._9;
        const v_page$34 = _State_34._8;
        const v_workers$24 = _State_34._7;
        const v_errors$35 = _State_34._6;
        const v_unexpected$35 = _State_34._5;
        const v_t$12 = _State_34._4;
        const v_shot$34 = _State_34._3;
        const v_asset$24 = _State_34._2;
        const bindings$35 = _State_34._1;
        const _arg$37 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$35, "assert");
        const _p$53 = "width";
        const _bind$134 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_figure, "getAttribute", [_p$53]);
        let _tmp$120;
        if (_bind$134.$tag === 1) {
          const _ok = _bind$134;
          _tmp$120 = _ok._0;
        } else {
          return _bind$134;
        }
        const _bind$135 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$120, (_cont_param$18) => {
          let _err;
          _L$2: {
            const _bind$136 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__33(_cont_param$18, bindings$35, v_asset$24, v_shot$34, v_t$12, v_unexpected$35, v_errors$35, v_workers$24, v_page$34, v_word$7, _cont$32, _err_cont$34, _arg$37));
            let _bind$137;
            if (_bind$136.$tag === 1) {
              const _ok = _bind$136;
              _bind$137 = _ok._0;
            } else {
              const _err$2 = _bind$136;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$137 === undefined) {
              return;
            } else {
              const _Some = _bind$137;
              const _payload = _Some;
              _cont$32(_payload);
              return;
            }
          }
          _err_cont$34(_err);
        }, _err_cont$34);
        let _tmp$121;
        if (_bind$135.$tag === 1) {
          const _ok = _bind$135;
          _tmp$121 = _ok._0;
        } else {
          return _bind$135;
        }
        const _tmp$122 = _tmp$121;
        if (_tmp$122.$tag === 1) {
          const _Some = _tmp$122;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__33(_payload, bindings$35, v_asset$24, v_shot$34, v_t$12, v_unexpected$35, v_errors$35, v_workers$24, v_page$34, v_word$7, _cont$32, _err_cont$34, _arg$37);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 35: {
        const _State_35 = _state$2;
        const _arg$38 = _State_35._12;
        const _err_cont$35 = _State_35._11;
        const _cont$33 = _State_35._10;
        const v_word$8 = _State_35._9;
        const v_page$35 = _State_35._8;
        const v_workers$25 = _State_35._7;
        const v_errors$36 = _State_35._6;
        const v_unexpected$36 = _State_35._5;
        const v_t$13 = _State_35._4;
        const v_shot$35 = _State_35._3;
        const v_asset$25 = _State_35._2;
        const bindings$36 = _State_35._1;
        const _cont_param$18 = _State_35._0;
        const _bind$136 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$38, "equal", [_cont_param$18, 1]);
        if (_bind$136.$tag === 1) {
          const _ok = _bind$136;
          _ok._0;
        } else {
          return _bind$136;
        }
        const _p$54 = "Cropped equation figure";
        const _bind$137 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_word$8, "getByAltText", [_p$54]);
        let v_figure$2;
        if (_bind$137.$tag === 1) {
          const _ok = _bind$137;
          v_figure$2 = _ok._0;
        } else {
          return _bind$137;
        }
        const _bind$138 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_figure$2, "waitFor", []);
        let _tmp$123;
        if (_bind$138.$tag === 1) {
          const _ok = _bind$138;
          _tmp$123 = _ok._0;
        } else {
          return _bind$138;
        }
        const _bind$139 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$123, (_cont_param$19) => {
          let _err;
          _L$2: {
            const _bind$140 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__34(_cont_param$19, bindings$36, v_asset$25, v_shot$35, v_t$13, v_unexpected$36, v_errors$36, v_workers$25, v_page$35, v_word$8, v_figure$2, _cont$33, _err_cont$35));
            let _bind$141;
            if (_bind$140.$tag === 1) {
              const _ok = _bind$140;
              _bind$141 = _ok._0;
            } else {
              const _err$2 = _bind$140;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$141 === undefined) {
              return;
            } else {
              const _Some = _bind$141;
              const _payload = _Some;
              _cont$33(_payload);
              return;
            }
          }
          _err_cont$35(_err);
        }, _err_cont$35);
        let _tmp$124;
        if (_bind$139.$tag === 1) {
          const _ok = _bind$139;
          _tmp$124 = _ok._0;
        } else {
          return _bind$139;
        }
        const _tmp$125 = _tmp$124;
        if (_tmp$125.$tag === 1) {
          const _Some = _tmp$125;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__34(_payload, bindings$36, v_asset$25, v_shot$35, v_t$13, v_unexpected$36, v_errors$36, v_workers$25, v_page$35, v_word$8, v_figure$2, _cont$33, _err_cont$35);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 36: {
        const _State_36 = _state$2;
        const _arg$39 = _State_36._12;
        const _err_cont$36 = _State_36._11;
        const _cont$34 = _State_36._10;
        const v_word$9 = _State_36._9;
        const v_page$36 = _State_36._8;
        const v_workers$26 = _State_36._7;
        const v_errors$37 = _State_36._6;
        const v_unexpected$37 = _State_36._5;
        const v_t$14 = _State_36._4;
        const v_shot$36 = _State_36._3;
        const v_asset$26 = _State_36._2;
        const bindings$37 = _State_36._1;
        const _cont_param$19 = _State_36._0;
        const _bind$140 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$39, "equal", [_cont_param$19, 0]);
        if (_bind$140.$tag === 1) {
          const _ok = _bind$140;
          _ok._0;
        } else {
          return _bind$140;
        }
        const _arg$40 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$37, "assert");
        const _p$55 = "img";
        const _bind$141 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_word$9, "locator", [_p$55]);
        let _tmp$126;
        if (_bind$141.$tag === 1) {
          const _ok = _bind$141;
          _tmp$126 = _ok._0;
        } else {
          return _bind$141;
        }
        const _bind$142 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$126, "count", []);
        let _tmp$127;
        if (_bind$142.$tag === 1) {
          const _ok = _bind$142;
          _tmp$127 = _ok._0;
        } else {
          return _bind$142;
        }
        const _bind$143 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$127, (_cont_param$20) => {
          let _err;
          _L$2: {
            const _bind$144 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__35(_cont_param$20, bindings$37, v_asset$26, v_shot$36, v_t$14, v_unexpected$37, v_errors$37, v_workers$26, v_page$36, v_word$9, _cont$34, _err_cont$36, _arg$40));
            let _bind$145;
            if (_bind$144.$tag === 1) {
              const _ok = _bind$144;
              _bind$145 = _ok._0;
            } else {
              const _err$2 = _bind$144;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$145 === undefined) {
              return;
            } else {
              const _Some = _bind$145;
              const _payload = _Some;
              _cont$34(_payload);
              return;
            }
          }
          _err_cont$36(_err);
        }, _err_cont$36);
        let _tmp$128;
        if (_bind$143.$tag === 1) {
          const _ok = _bind$143;
          _tmp$128 = _ok._0;
        } else {
          return _bind$143;
        }
        const _tmp$129 = _tmp$128;
        if (_tmp$129.$tag === 1) {
          const _Some = _tmp$129;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__35(_payload, bindings$37, v_asset$26, v_shot$36, v_t$14, v_unexpected$37, v_errors$37, v_workers$26, v_page$36, v_word$9, _cont$34, _err_cont$36, _arg$40);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 37: {
        const _State_37 = _state$2;
        const _arg$41 = _State_37._12;
        const _err_cont$37 = _State_37._11;
        const _cont$35 = _State_37._10;
        const v_word$10 = _State_37._9;
        const v_page$37 = _State_37._8;
        const v_workers$27 = _State_37._7;
        const v_errors$38 = _State_37._6;
        const v_unexpected$38 = _State_37._5;
        const v_t$15 = _State_37._4;
        const v_shot$37 = _State_37._3;
        const v_asset$27 = _State_37._2;
        const bindings$38 = _State_37._1;
        const _cont_param$20 = _State_37._0;
        const _p$56 = "<img src=x>";
        const _bind$144 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$41, "equal", [_cont_param$20, _p$56]);
        if (_bind$144.$tag === 1) {
          const _ok = _bind$144;
          _ok._0;
        } else {
          return _bind$144;
        }
        const _arg$42 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$38, "assert");
        const _p$57 = "td img";
        const _bind$145 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_word$10, "locator", [_p$57]);
        let _tmp$130;
        if (_bind$145.$tag === 1) {
          const _ok = _bind$145;
          _tmp$130 = _ok._0;
        } else {
          return _bind$145;
        }
        const _bind$146 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$130, "count", []);
        let _tmp$131;
        if (_bind$146.$tag === 1) {
          const _ok = _bind$146;
          _tmp$131 = _ok._0;
        } else {
          return _bind$146;
        }
        const _bind$147 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$131, (_cont_param$21) => {
          let _err;
          _L$2: {
            const _bind$148 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__36(_cont_param$21, bindings$38, v_asset$27, v_shot$37, v_t$15, v_unexpected$38, v_errors$38, v_workers$27, v_page$37, v_word$10, _cont$35, _err_cont$37, _arg$42));
            let _bind$149;
            if (_bind$148.$tag === 1) {
              const _ok = _bind$148;
              _bind$149 = _ok._0;
            } else {
              const _err$2 = _bind$148;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$149 === undefined) {
              return;
            } else {
              const _Some = _bind$149;
              const _payload = _Some;
              _cont$35(_payload);
              return;
            }
          }
          _err_cont$37(_err);
        }, _err_cont$37);
        let _tmp$132;
        if (_bind$147.$tag === 1) {
          const _ok = _bind$147;
          _tmp$132 = _ok._0;
        } else {
          return _bind$147;
        }
        const _tmp$133 = _tmp$132;
        if (_tmp$133.$tag === 1) {
          const _Some = _tmp$133;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__36(_payload, bindings$38, v_asset$27, v_shot$37, v_t$15, v_unexpected$38, v_errors$38, v_workers$27, v_page$37, v_word$10, _cont$35, _err_cont$37, _arg$42);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 38: {
        const _State_38 = _state$2;
        const _arg$43 = _State_38._12;
        const _err_cont$38 = _State_38._11;
        const _cont$36 = _State_38._10;
        const v_word$11 = _State_38._9;
        const v_page$38 = _State_38._8;
        const v_workers$28 = _State_38._7;
        const v_errors$39 = _State_38._6;
        const v_unexpected$39 = _State_38._5;
        const v_t$16 = _State_38._4;
        const v_shot$38 = _State_38._3;
        const v_asset$28 = _State_38._2;
        const bindings$39 = _State_38._1;
        const _cont_param$21 = _State_38._0;
        const _p$58 = "你好 MoonLeaf1";
        const _bind$148 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$43, "equal", [_cont_param$21, _p$58]);
        if (_bind$148.$tag === 1) {
          const _ok = _bind$148;
          _ok._0;
        } else {
          return _bind$148;
        }
        const _arg$44 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$39, "assert");
        const _p$59 = "td";
        const _bind$149 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_word$11, "locator", [_p$59]);
        let _tmp$134;
        if (_bind$149.$tag === 1) {
          const _ok = _bind$149;
          _tmp$134 = _ok._0;
        } else {
          return _bind$149;
        }
        const _bind$150 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$134, "textContent", []);
        let _tmp$135;
        if (_bind$150.$tag === 1) {
          const _ok = _bind$150;
          _tmp$135 = _ok._0;
        } else {
          return _bind$150;
        }
        const _bind$151 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$135, (_cont_param$22) => {
          let _err;
          _L$2: {
            const _bind$152 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__37(_cont_param$22, bindings$39, v_asset$28, v_shot$38, v_t$16, v_unexpected$39, v_errors$39, v_workers$28, v_page$38, v_word$11, _cont$36, _err_cont$38, _arg$44));
            let _bind$153;
            if (_bind$152.$tag === 1) {
              const _ok = _bind$152;
              _bind$153 = _ok._0;
            } else {
              const _err$2 = _bind$152;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$153 === undefined) {
              return;
            } else {
              const _Some = _bind$153;
              const _payload = _Some;
              _cont$36(_payload);
              return;
            }
          }
          _err_cont$38(_err);
        }, _err_cont$38);
        let _tmp$136;
        if (_bind$151.$tag === 1) {
          const _ok = _bind$151;
          _tmp$136 = _ok._0;
        } else {
          return _bind$151;
        }
        const _tmp$137 = _tmp$136;
        if (_tmp$137.$tag === 1) {
          const _Some = _tmp$137;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__37(_payload, bindings$39, v_asset$28, v_shot$38, v_t$16, v_unexpected$39, v_errors$39, v_workers$28, v_page$38, v_word$11, _cont$36, _err_cont$38, _arg$44);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 39: {
        const _State_39 = _state$2;
        const _err_cont$39 = _State_39._11;
        const _cont$37 = _State_39._10;
        const v_word$12 = _State_39._9;
        const v_page$39 = _State_39._8;
        const v_workers$29 = _State_39._7;
        const v_errors$40 = _State_39._6;
        const v_unexpected$40 = _State_39._5;
        const v_t$17 = _State_39._4;
        const v_shot$39 = _State_39._3;
        const v_asset$29 = _State_39._2;
        const bindings$40 = _State_39._1;
        const _arg$45 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$40, "assert");
        const _p$60 = "[data-paragraph=\"0\"]";
        const _bind$152 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_word$12, "locator", [_p$60]);
        let _tmp$138;
        if (_bind$152.$tag === 1) {
          const _ok = _bind$152;
          _tmp$138 = _ok._0;
        } else {
          return _bind$152;
        }
        const _bind$153 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$138, "textContent", []);
        let _tmp$139;
        if (_bind$153.$tag === 1) {
          const _ok = _bind$153;
          _tmp$139 = _ok._0;
        } else {
          return _bind$153;
        }
        const _bind$154 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$139, (_cont_param$22) => {
          let _err;
          _L$2: {
            const _bind$155 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__38(_cont_param$22, bindings$40, v_asset$29, v_shot$39, v_t$17, v_unexpected$40, v_errors$40, v_workers$29, v_page$39, v_word$12, _cont$37, _err_cont$39, _arg$45));
            let _bind$156;
            if (_bind$155.$tag === 1) {
              const _ok = _bind$155;
              _bind$156 = _ok._0;
            } else {
              const _err$2 = _bind$155;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$156 === undefined) {
              return;
            } else {
              const _Some = _bind$156;
              const _payload = _Some;
              _cont$37(_payload);
              return;
            }
          }
          _err_cont$39(_err);
        }, _err_cont$39);
        let _tmp$140;
        if (_bind$154.$tag === 1) {
          const _ok = _bind$154;
          _tmp$140 = _ok._0;
        } else {
          return _bind$154;
        }
        const _tmp$141 = _tmp$140;
        if (_tmp$141.$tag === 1) {
          const _Some = _tmp$141;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__38(_payload, bindings$40, v_asset$29, v_shot$39, v_t$17, v_unexpected$40, v_errors$40, v_workers$29, v_page$39, v_word$12, _cont$37, _err_cont$39, _arg$45);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      default: {
        const _State_40 = _state$2;
        const _err_cont$40 = _State_40._10;
        const _cont$38 = _State_40._9;
        const v_page$40 = _State_40._8;
        const v_workers$30 = _State_40._7;
        const v_errors$41 = _State_40._6;
        const v_unexpected$41 = _State_40._5;
        const v_t$18 = _State_40._4;
        const v_shot$40 = _State_40._3;
        const v_asset$30 = _State_40._2;
        const bindings$41 = _State_40._1;
        const _p$61 = "wiki-docx-document";
        const _bind$155 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_page$40, "getByTestId", [_p$61]);
        let v_word$13;
        if (_bind$155.$tag === 1) {
          const _ok = _bind$155;
          v_word$13 = _ok._0;
        } else {
          return _bind$155;
        }
        const _p$62 = "mfrac";
        const _bind$156 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_word$13, "locator", [_p$62]);
        let _tmp$142;
        if (_bind$156.$tag === 1) {
          const _ok = _bind$156;
          _tmp$142 = _ok._0;
        } else {
          return _bind$156;
        }
        const _bind$157 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$142, "waitFor", []);
        let _tmp$143;
        if (_bind$157.$tag === 1) {
          const _ok = _bind$157;
          _tmp$143 = _ok._0;
        } else {
          return _bind$157;
        }
        const _bind$158 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$143, (_cont_param$22) => {
          let _err;
          _L$2: {
            const _bind$159 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__39(_cont_param$22, bindings$41, v_asset$30, v_shot$40, v_t$18, v_unexpected$41, v_errors$41, v_workers$30, v_page$40, v_word$13, _cont$38, _err_cont$40));
            let _bind$160;
            if (_bind$159.$tag === 1) {
              const _ok = _bind$159;
              _bind$160 = _ok._0;
            } else {
              const _err$2 = _bind$159;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$160 === undefined) {
              return;
            } else {
              const _Some = _bind$160;
              const _payload = _Some;
              _cont$38(_payload);
              return;
            }
          }
          _err_cont$40(_err);
        }, _err_cont$40);
        let _tmp$144;
        if (_bind$158.$tag === 1) {
          const _ok = _bind$158;
          _tmp$144 = _ok._0;
        } else {
          return _bind$158;
        }
        const _tmp$145 = _tmp$144;
        if (_tmp$145.$tag === 1) {
          const _Some = _tmp$145;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__39(_payload, bindings$41, v_asset$30, v_shot$40, v_t$18, v_unexpected$41, v_errors$41, v_workers$30, v_page$40, v_word$13, _cont$38, _err_cont$40);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS864(_state) {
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
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._7;
        const _cont = _State_1._6;
        const v_workers = _State_1._5;
        const v_errors = _State_1._4;
        const v_unexpected = _State_1._3;
        const v_context = _State_1._2;
        const v_t = _State_1._1;
        const _cont_param = _State_1._0;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workers", _1: v_workers }, { _0: "unexpected", _1: v_unexpected }, { _0: "errors", _1: v_errors }], 3))]);
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_t, "diagnostic", [_tmp$3]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_context, "close", []);
        let _tmp$4;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$4 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$4, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS864(new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__0(_cont_param$2, _cont_param));
            let _tmp$5;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$7;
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
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__0(_payload, _cont_param);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._11;
        const _cont$2 = _State_2._10;
        const v_origin = _State_2._9;
        const v_workers$2 = _State_2._8;
        const v_errors$2 = _State_2._7;
        const v_unexpected$2 = _State_2._6;
        const v_context$2 = _State_2._5;
        const v_t$2 = _State_2._4;
        const v_shot = _State_2._3;
        const v_asset = _State_2._2;
        const bindings = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$2, "setDefaultTimeout", [10000]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _p$2 = "worker";
        const _p$3 = (v_worker) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_workers$2, "push", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge4call(v_worker, "url", [])]), "pathname")]);
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$2, "on", [_p$2, _p$3]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _p$4 = "pageerror";
        const _p$5 = (v_error) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_errors$2, "push", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_error, "message")]);
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$2, "on", [_p$4, _p$5]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _p$6 = "console";
        const _p$7 = (v_msg) => {
          const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_msg, "type", []);
          const _p$8 = "error";
          const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$7, _p$8);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$9)) {
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_errors$2, "push", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_msg, "text", [])]);
          }
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$2, "on", [_p$6, _p$7]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$3, _err_cont$3) => {
          const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$2, "goto", [v_origin]);
          let _tmp$7;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _tmp$7 = _ok._0;
          } else {
            return _bind$12;
          }
          const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$7, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$14 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont$3, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__40(_cont_param$3, bindings, v_asset, v_shot, v_t$2, v_unexpected$2, v_errors$2, v_workers$2, _cont_param$2, _cont$3, _err_cont$3));
              let _bind$15;
              if (_bind$14.$tag === 1) {
                const _ok = _bind$14;
                _bind$15 = _ok._0;
              } else {
                const _err$2 = _bind$14;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$15 === undefined) {
                return;
              } else {
                const _Some = _bind$15;
                const _payload = _Some;
                _cont$3(_payload);
                return;
              }
            }
            _err_cont$3(_err);
          }, _err_cont$3);
          let _tmp$8;
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _tmp$8 = _ok._0;
          } else {
            return _bind$13;
          }
          const _tmp$9 = _tmp$8;
          if (_tmp$9.$tag === 1) {
            const _Some = _tmp$9;
            const _payload = _Some._0;
            return _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS863(_cont$3, new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS709State__40(_payload, bindings, v_asset, v_shot, v_t$2, v_unexpected$2, v_errors$2, v_workers$2, _cont_param$2, _cont$3, _err_cont$3));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$12 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS864(new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__1(_cont_param$3, v_t$2, v_context$2, v_unexpected$2, v_errors$2, v_workers$2, _cont$2, _err_cont$2));
            let _tmp$7;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _tmp$7 = _ok._0;
            } else {
              const _err$2 = _bind$12;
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
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__1(_payload, v_t$2, v_context$2, v_unexpected$2, v_errors$2, v_workers$2, _cont$2, _err_cont$2);
          continue _L;
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._11;
        const _cont$3 = _State_3._10;
        const v_origin$2 = _State_3._9;
        const v_workers$3 = _State_3._8;
        const v_errors$3 = _State_3._7;
        const v_unexpected$3 = _State_3._6;
        const v_context$3 = _State_3._5;
        const v_t$3 = _State_3._4;
        const v_shot$2 = _State_3._3;
        const v_asset$2 = _State_3._2;
        const bindings$2 = _State_3._1;
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_context$3, "newPage", []);
        let _tmp$7;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$7 = _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$7, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$15 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS864(new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__2(_cont_param$3, bindings$2, v_asset$2, v_shot$2, v_t$3, v_context$3, v_unexpected$3, v_errors$3, v_workers$3, v_origin$2, _cont$3, _err_cont$3));
            let _tmp$8;
            if (_bind$15.$tag === 1) {
              const _ok = _bind$15;
              _tmp$8 = _ok._0;
            } else {
              const _err$2 = _bind$15;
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
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$8 = _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$9 = _tmp$8;
        if (_tmp$9.$tag === 1) {
          const _Some = _tmp$9;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__2(_payload, bindings$2, v_asset$2, v_shot$2, v_t$3, v_context$3, v_unexpected$3, v_errors$3, v_workers$3, v_origin$2, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._11;
        const _cont$4 = _State_4._10;
        const v_truetype = _State_4._9;
        const v_context$4 = _State_4._8;
        const v_t$4 = _State_4._7;
        const v_test_html = _State_4._6;
        const v_shot$3 = _State_4._5;
        const v_assets = _State_4._4;
        const v_asset$3 = _State_4._3;
        const v_files = _State_4._2;
        const bindings$3 = _State_4._1;
        const v_unexpected$4 = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
        const v_errors$4 = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
        const v_workers$4 = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
        const _p$8 = "https://moonleaf.invalid";
        const v_origin$3 = _p$8;
        const _tmp$10 = v_asset$3.val;
        const _p$9 = "index";
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$10, [_p$9]);
        let v_shell;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          v_shell = _ok._0;
        } else {
          return _bind$15;
        }
        const _p$10 = "**/*";
        const _p$11 = (v_route) => {
          const v_url = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
          v_url.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(v_route, "request", []), "url", [])]);
          const v_path = _M0FP36vectie14moondesk_2dweb6bridge3get(v_url.val, "pathname");
          const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_url.val, "origin"), v_origin$3);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$12)) {
            const _p$13 = "/";
            const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_path, _p$13);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$14)) {
              const _tmp$11 = { _0: "body", _1: v_test_html };
              const _p$15 = "text/html";
              return _M0FP36vectie14moondesk_2dweb6bridge4call(v_route, "fulfill", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$11, { _0: "contentType", _1: _p$15 }], 2))]);
            }
            const _p$15 = "/page.js";
            const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_path, _p$15);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$16)) {
              const _p$17 = "application/javascript";
              const _tmp$11 = { _0: "contentType", _1: _p$17 };
              const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "readFileSync");
              const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6global("URL");
              const _p$18 = "./fixtures/moonleaf/page.js";
              const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$13, [_p$18, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "meta"), "url")]);
              const _p$19 = "utf8";
              const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [_tmp$14, _p$19]);
              const _p$20 = "/__wiki-docx-runtime__";
              const _tmp$16 = v_asset$3.val;
              const _p$21 = "wiki-docx-runtime";
              const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "replaceAll", [_p$20, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$16, [_p$21])]);
              const _p$22 = "/__moonstem-preview-runtime__";
              const _tmp$18 = v_asset$3.val;
              const _p$23 = "moonstem-preview-runtime";
              return _M0FP36vectie14moondesk_2dweb6bridge4call(v_route, "fulfill", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$11, { _0: "body", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "replaceAll", [_p$22, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$18, [_p$23])]) }], 2))]);
            }
            const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_path, v_shell);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$17)) {
              const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "readFileSync");
              const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6global("URL");
              const _p$18 = "./fixtures/moonleaf/preload.js";
              const _tmp$13 = { _0: "body", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$12, [_p$18, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "meta"), "url")])]) };
              const _p$19 = "application/javascript";
              return _M0FP36vectie14moondesk_2dweb6bridge4call(v_route, "fulfill", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, { _0: "contentType", _1: _p$19 }], 2))]);
            }
            const _p$18 = "/sample.pdf";
            const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_path, _p$18);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$19, () => {
              const _p$20 = "/sample.docx";
              const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_path, _p$20);
              return _p$21;
            }))) {
              const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "readFileSync");
              const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6global("URL");
              const _p$20 = "./fixtures/moonleaf";
              const _tmp$13 = { _0: "body", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$12, [_M0FP36vectie14moondesk_2dweb6bridge3add(_p$20, v_path), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "meta"), "url")])]) };
              let _tmp$14;
              const _p$21 = ".pdf";
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_path, "endsWith", [_p$21]))) {
                const _p$22 = "application/pdf";
                _tmp$14 = _p$22;
              } else {
                const _p$22 = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
                _tmp$14 = _p$22;
              }
              return _M0FP36vectie14moondesk_2dweb6bridge4call(v_route, "fulfill", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, { _0: "contentType", _1: _tmp$14 }], 2))]);
            }
            const _p$20 = "/en-US.json";
            const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_path, _p$20);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$21)) {
              const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "readFileSync");
              const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6global("URL");
              const _p$22 = "../../locales/en-US.json";
              const _tmp$13 = { _0: "body", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$12, [_p$22, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "meta"), "url")])]) };
              const _p$23 = "application/json";
              return _M0FP36vectie14moondesk_2dweb6bridge4call(v_route, "fulfill", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, { _0: "contentType", _1: _p$23 }], 2))]);
            }
            const _p$22 = "/truetype.pdf";
            const _p$23 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_path, _p$22);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$23, () => {
              const _p$24 = "/graphics.pdf";
              const _p$25 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_path, _p$24);
              return _p$25;
            }))) {
              let _tmp$11;
              const _p$24 = "/truetype.pdf";
              const _p$25 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_path, _p$24);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$25)) {
                _tmp$11 = v_truetype;
              } else {
                _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Buffer"), "from", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "graphicsPDF"), [])]);
              }
              const _tmp$12 = { _0: "body", _1: _tmp$11 };
              const _p$26 = "application/pdf";
              return _M0FP36vectie14moondesk_2dweb6bridge4call(v_route, "fulfill", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$12, { _0: "contentType", _1: _p$26 }], 2))]);
            }
            const _p$24 = "/assets/";
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_path, "startsWith", [_p$24]), () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_files.val, "includes", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_path, "slice", [8])])))) {
              return _M0FP36vectie14moondesk_2dweb6bridge4call(v_route, "fulfill", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "path", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "fileURLToPath"), [_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [_M0FP36vectie14moondesk_2dweb6bridge4call(v_path, "slice", [8]), v_assets])]) }], 1))]);
            }
          }
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_unexpected$4, "push", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_url.val, "href")]);
          return _M0FP36vectie14moondesk_2dweb6bridge4call(v_route, "abort", []);
        };
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_context$4, "route", [_p$10, _p$11]);
        let _tmp$11;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$11 = _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$11, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$18 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS864(new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__3(_cont_param$3, bindings$3, v_asset$3, v_shot$3, v_t$4, v_context$4, v_unexpected$4, v_errors$4, v_workers$4, v_origin$3, _cont$4, _err_cont$4));
            let _tmp$12;
            if (_bind$18.$tag === 1) {
              const _ok = _bind$18;
              _tmp$12 = _ok._0;
            } else {
              const _err$2 = _bind$18;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$13 = _tmp$12;
            if (_tmp$13.$tag === 1) {
              const _Some = _tmp$13;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$12;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$12 = _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$13 = _tmp$12;
        if (_tmp$13.$tag === 1) {
          const _Some = _tmp$13;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__3(_payload, bindings$3, v_asset$3, v_shot$3, v_t$4, v_context$4, v_unexpected$4, v_errors$4, v_workers$4, v_origin$3, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._11;
        const _cont$5 = _State_5._10;
        const v_printing = _State_5._9;
        const v_context$5 = _State_5._8;
        const v_t$5 = _State_5._7;
        const v_test_html$2 = _State_5._6;
        const v_shot$4 = _State_5._5;
        const v_assets$2 = _State_5._4;
        const v_asset$4 = _State_5._3;
        const v_files$2 = _State_5._2;
        const bindings$4 = _State_5._1;
        const _cont_param$3 = _State_5._0;
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_printing, "close", []);
        let _tmp$14;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$14 = _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$14, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$20 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS864(new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__4(_cont_param$4, bindings$4, v_files$2, v_asset$4, v_assets$2, v_shot$4, v_test_html$2, v_t$5, v_context$5, _cont_param$3, _cont$5, _err_cont$5));
            let _tmp$15;
            if (_bind$20.$tag === 1) {
              const _ok = _bind$20;
              _tmp$15 = _ok._0;
            } else {
              const _err$2 = _bind$20;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$16 = _tmp$15;
            if (_tmp$16.$tag === 1) {
              const _Some = _tmp$16;
              const _payload = _Some._0;
              _cont$5(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
        let _tmp$15;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$15 = _ok._0;
        } else {
          return _bind$19;
        }
        const _tmp$16 = _tmp$15;
        if (_tmp$16.$tag === 1) {
          const _Some = _tmp$16;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__4(_payload, bindings$4, v_files$2, v_asset$4, v_assets$2, v_shot$4, v_test_html$2, v_t$5, v_context$5, _cont_param$3, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._11;
        const _cont$6 = _State_6._10;
        const v_printing$2 = _State_6._9;
        const v_context$6 = _State_6._8;
        const v_t$6 = _State_6._7;
        const v_test_html$3 = _State_6._6;
        const v_shot$5 = _State_6._5;
        const v_assets$3 = _State_6._4;
        const v_asset$5 = _State_6._3;
        const v_files$3 = _State_6._2;
        const bindings$5 = _State_6._1;
        const _p$12 = "8in";
        const _tmp$17 = { _0: "width", _1: _p$12 };
        const _p$13 = "4in";
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_printing$2, "pdf", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$17, { _0: "height", _1: _p$13 }, { _0: "printBackground", _1: true }], 3))]);
        let _tmp$18;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$18 = _ok._0;
        } else {
          return _bind$20;
        }
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$18, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$22 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS864(new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__5(_cont_param$4, bindings$5, v_files$3, v_asset$5, v_assets$3, v_shot$5, v_test_html$3, v_t$6, v_context$6, v_printing$2, _cont$6, _err_cont$6));
            let _tmp$19;
            if (_bind$22.$tag === 1) {
              const _ok = _bind$22;
              _tmp$19 = _ok._0;
            } else {
              const _err$2 = _bind$22;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$20 = _tmp$19;
            if (_tmp$20.$tag === 1) {
              const _Some = _tmp$20;
              const _payload = _Some._0;
              _cont$6(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$6(_err);
        }, _err_cont$6);
        let _tmp$19;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$19 = _ok._0;
        } else {
          return _bind$21;
        }
        const _tmp$20 = _tmp$19;
        if (_tmp$20.$tag === 1) {
          const _Some = _tmp$20;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__5(_payload, bindings$5, v_files$3, v_asset$5, v_assets$3, v_shot$5, v_test_html$3, v_t$6, v_context$6, v_printing$2, _cont$6, _err_cont$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 7: {
        const _State_7 = _state$2;
        const _err_cont$7 = _State_7._10;
        const _cont$7 = _State_7._9;
        const v_context$7 = _State_7._8;
        const v_t$7 = _State_7._7;
        const v_test_html$4 = _State_7._6;
        const v_shot$6 = _State_7._5;
        const v_assets$4 = _State_7._4;
        const v_asset$6 = _State_7._3;
        const v_files$4 = _State_7._2;
        const bindings$6 = _State_7._1;
        const _cont_param$4 = _State_7._0;
        const _p$14 = "<meta charset=utf-8><h1 style=\"font: bold 32px Arial\">MoonLeaf — Café Ω</h1><p style=\"font: 24px Arial\">Édition 2026 · ê ñ ö ß</p>";
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$4, "setContent", [_p$14]);
        let _tmp$21;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$21 = _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$21, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$24 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS864(new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__6(_cont_param$5, bindings$6, v_files$4, v_asset$6, v_assets$4, v_shot$6, v_test_html$4, v_t$7, v_context$7, _cont_param$4, _cont$7, _err_cont$7));
            let _tmp$22;
            if (_bind$24.$tag === 1) {
              const _ok = _bind$24;
              _tmp$22 = _ok._0;
            } else {
              const _err$2 = _bind$24;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$23 = _tmp$22;
            if (_tmp$23.$tag === 1) {
              const _Some = _tmp$23;
              const _payload = _Some._0;
              _cont$7(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$7(_err);
        }, _err_cont$7);
        let _tmp$22;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$22 = _ok._0;
        } else {
          return _bind$23;
        }
        const _tmp$23 = _tmp$22;
        if (_tmp$23.$tag === 1) {
          const _Some = _tmp$23;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__6(_payload, bindings$6, v_files$4, v_asset$6, v_assets$4, v_shot$6, v_test_html$4, v_t$7, v_context$7, _cont_param$4, _cont$7, _err_cont$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 8: {
        const _State_8 = _state$2;
        const _err_cont$8 = _State_8._9;
        const _cont$8 = _State_8._8;
        const v_t$8 = _State_8._7;
        const v_test_html$5 = _State_8._6;
        const v_shot$7 = _State_8._5;
        const v_assets$5 = _State_8._4;
        const v_asset$7 = _State_8._3;
        const v_files$5 = _State_8._2;
        const bindings$7 = _State_8._1;
        const _cont_param$5 = _State_8._0;
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$5, "newPage", []);
        let _tmp$24;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$24 = _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$24, (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$26 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS864(new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__7(_cont_param$6, bindings$7, v_files$5, v_asset$7, v_assets$5, v_shot$7, v_test_html$5, v_t$8, _cont_param$5, _cont$8, _err_cont$8));
            let _tmp$25;
            if (_bind$26.$tag === 1) {
              const _ok = _bind$26;
              _tmp$25 = _ok._0;
            } else {
              const _err$2 = _bind$26;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$26 = _tmp$25;
            if (_tmp$26.$tag === 1) {
              const _Some = _tmp$26;
              const _payload = _Some._0;
              _cont$8(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$8(_err);
        }, _err_cont$8);
        let _tmp$25;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _tmp$25 = _ok._0;
        } else {
          return _bind$25;
        }
        const _tmp$26 = _tmp$25;
        if (_tmp$26.$tag === 1) {
          const _Some = _tmp$26;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__7(_payload, bindings$7, v_files$5, v_asset$7, v_assets$5, v_shot$7, v_test_html$5, v_t$8, _cont_param$5, _cont$8, _err_cont$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_9 = _state$2;
        const _err_cont$9 = _State_9._9;
        const _cont$9 = _State_9._8;
        const v_t$9 = _State_9._7;
        const v_test_html$6 = _State_9._6;
        const v_shot$8 = _State_9._5;
        const v_assets$6 = _State_9._4;
        const v_asset$8 = _State_9._3;
        const v_files$6 = _State_9._2;
        const bindings$8 = _State_9._1;
        const _cont_param$6 = _State_9._0;
        const _p$15 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(_cont_param$6, "close", []);
        const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_t$9, "after", [_p$15]);
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _ok._0;
        } else {
          return _bind$26;
        }
        const _p$16 = "Chrome ";
        const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$6, "version", []);
        let _tmp$27;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _tmp$27 = _ok._0;
        } else {
          return _bind$27;
        }
        const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_t$9, "diagnostic", [_M0FP36vectie14moondesk_2dweb6bridge3add(_p$16, _tmp$27)]);
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _ok._0;
        } else {
          return _bind$28;
        }
        const _tmp$28 = { _0: "offline", _1: true };
        const _p$17 = "block";
        const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$6, "newContext", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$28, { _0: "serviceWorkers", _1: _p$17 }, { _0: "viewport", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "width", _1: 860 }, { _0: "height", _1: 1360 }], 2)) }], 3))]);
        let _tmp$29;
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _tmp$29 = _ok._0;
        } else {
          return _bind$29;
        }
        const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$29, (_cont_param$7) => {
          let _err;
          _L$2: {
            const _bind$31 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS864(new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__8(_cont_param$7, bindings$8, v_files$6, v_asset$8, v_assets$6, v_shot$8, v_test_html$6, v_t$9, _cont$9, _err_cont$9));
            let _tmp$30;
            if (_bind$31.$tag === 1) {
              const _ok = _bind$31;
              _tmp$30 = _ok._0;
            } else {
              const _err$2 = _bind$31;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$31 = _tmp$30;
            if (_tmp$31.$tag === 1) {
              const _Some = _tmp$31;
              const _payload = _Some._0;
              _cont$9(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$9(_err);
        }, _err_cont$9);
        let _tmp$30;
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _tmp$30 = _ok._0;
        } else {
          return _bind$30;
        }
        const _tmp$31 = _tmp$30;
        if (_tmp$31.$tag === 1) {
          const _Some = _tmp$31;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__8(_payload, bindings$8, v_files$6, v_asset$8, v_assets$6, v_shot$8, v_test_html$6, v_t$9, _cont$9, _err_cont$9);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initialize(bindings) {
  const v_files = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_asset = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = (v_prefix, arg_1) => {
    const v_ext = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => {
      const _p$3 = "js";
      return _p$3;
    });
    const _tmp$2 = v_files.val;
    const _p$3 = (v_name) => {
      const _p$4 = "-";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_name, "startsWith", [_M0FP36vectie14moondesk_2dweb6bridge3add(v_prefix, _p$4)]), () => {
        const _p$5 = ".";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_name, "endsWith", [_M0FP36vectie14moondesk_2dweb6bridge3add(_p$5, v_ext)]);
      });
    };
    const v_found = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "filter", [_p$3]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_found, "length");
    const _p$4 = "expected one ";
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$4, v_prefix);
    const _p$5 = " chunk in dist";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "equal", [_tmp$4, 1, _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$5, _p$5)]);
    const _p$6 = "/assets/";
    return _M0FP36vectie14moondesk_2dweb6bridge3add(_p$6, _M0FP36vectie14moondesk_2dweb6bridge3get(v_found, _M0FP36vectie14moondesk_2dweb6bridge4text(0)));
  };
  v_asset.val = _p$2;
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "createRequire"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "meta"), "url")]);
  const _p$3 = "playwright";
  const group_446 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$3]);
  const v_chromium = _M0FP36vectie14moondesk_2dweb6bridge3get(group_446, "chromium");
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("URL");
  const _p$4 = "./dist/assets/";
  const v_assets = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$4, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "meta"), "url")]);
  v_files.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "readdirSync"), [v_assets]);
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("URL");
  const _p$5 = "./_build/leaf-check/";
  const v_output = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$5, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "meta"), "url")]);
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "mkdirSync"), [v_output, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }], 1))]);
  const _p$6 = (v_name) => {
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "fileURLToPath");
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("URL");
    const _p$7 = ".png";
    return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_M0FP36vectie14moondesk_2dweb6bridge3add(v_name, _p$7), v_output])]);
  };
  const v_shot = _p$6;
  const _tmp$5 = v_asset.val;
  const _p$7 = "index";
  const _p$8 = "css";
  const _p$9 = `<!doctype html><html lang=\"en\"><meta charset=\"UTF-8\">\n<link rel=\"stylesheet\" href=\"${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_p$7, _p$8]))}\">\n<style>body{margin:0;background:white;overflow:auto}main{width:820px;background:white}</style>\n<main id=\"app\">\n  <div data-testid=\"wiki-docx-document\" data-editing=\"false\" data-source-url=\"/sample.docx\">\n    <pre data-docx-model hidden>[{\"index\":0,\"runs\":[{\"text\":\"你好 MoonLeaf\"}]},{\"index\":1,\"runs\":[{\"text\":\"&lt;img src=x&gt;\"}]}]</pre>\n    <input data-docx-input hidden>\n  </div>\n  <div id=\"editor\" data-workspace-id=\"offline\" data-source-path=\"sample.tex\">\n    <div class=\"moonstem-preview\" data-testid=\"moonstem-preview\" hidden></div>\n  </div>\n</main>\n<button id=\"truetype\">TrueType</button>\n<button id=\"graphics\">Graphics</button>\n<script type=\"module\" src=\"/page.js\"></script></html>`;
  const v_test_html = _p$9;
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$10 = "isolated production Word and PDF views work offline with actual Chrome Workers";
  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "timeout", _1: 60000 }], 1));
  const _p$11 = (v_t) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _p$12 = "chrome";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_chromium, "launch", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "channel", _1: _p$12 }, { _0: "headless", _1: true }], 2))]);
    let _tmp$8;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$8 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$8, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS864(new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__9(_cont_param, bindings, v_files, v_asset, v_assets, v_shot, v_test_html, v_t, _cont, _err_cont));
        let _tmp$9;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$9 = _ok._0;
        } else {
          const _err$2 = _bind$5;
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
    let _tmp$9;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$9 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$10 = _tmp$9;
    if (_tmp$10.$tag === 1) {
      const _Some = _tmp$10;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initializeN16_2aasync__driverS864(new _M0DTP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs71_24vectie_2fmoondesk_2dweb_2fmoonleaf__browser__smoke__mjs_2einitializeL5StateS588State__9(_payload, bindings, v_files, v_asset, v_assets, v_shot, v_test_html, v_t, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$10, _tmp$7, _p$11]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moondesk_2dweb29moonleaf__browser__smoke__mjs10initialize({meta: import.meta, "assert": deskImport0["default"], "mkdirSync": deskImport1["mkdirSync"], "readdirSync": deskImport1["readdirSync"], "readFileSync": deskImport1["readFileSync"], "createRequire": deskImport2["createRequire"], "test": deskImport3["default"], "fileURLToPath": deskImport4["fileURLToPath"], "graphicsPDF": deskImport5["graphicsPDF"]});
