// Generated from ui/desk-web/workspace_features_runtime_test_mjs/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "./test-realms.mjs"
import * as deskImport1 from "node:assert/strict"
import * as deskImport2 from "node:test"
import * as deskImport3 from "./workspace-features-runtime.js"
import * as deskImport4 from "node:fs/promises"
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
function _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5228State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5228State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS52211_2awhile__1(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS52211_2awhile__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5228State__2(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5228State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5488State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5488State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5438State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5438State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5438State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5438State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5968State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5968State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5918State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5918State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5918State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5918State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS6448State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS6448State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS6448State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS6448State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS6448State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS6448State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS6398State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS6398State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS6398State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS6398State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS7288State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS7288State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS7288State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS7288State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS7228State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS7228State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS7229_2afor__1(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS7229_2afor__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS7228State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS7228State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS7228State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS7228State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS8168State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS8168State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS8168State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS8168State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS8118State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS8118State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS8118State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS8118State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS8948State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS8948State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS8898State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS8898State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS8898State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS8898State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS9408State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS9408State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS9408State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS9408State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS9358State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS9358State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS9358State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS9358State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS10218State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS10218State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS9988State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS9988State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS9988State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS9988State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS9988State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS9988State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS9988State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS9988State__3.prototype.$tag = 3;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS10038State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS10038State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS10968State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS10968State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS10969_2afor__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS10969_2afor__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS10968State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS10968State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS10968State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS10968State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS11028State__0(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS11028State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS11808State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS11808State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS11808State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS11808State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS11808State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS11808State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS11808State__3(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS11808State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS11758State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS11758State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS11758State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS11758State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS12738State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS12738State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS12738State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS12738State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS12688State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS12688State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS12688State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS12688State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS13358State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS13358State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS13358State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS13358State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS13358State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS13358State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS13308State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS13308State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS13308State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS13308State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14178State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14178State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14178State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14178State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14118State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14118State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14119_2afor__1(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14119_2afor__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14118State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14118State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14118State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14118State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS15068State__0(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS15068State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS15068State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS15068State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14998State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14998State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14999_2afor__1(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14999_2afor__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14998State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14998State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14999_2afor__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14999_2afor__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14998State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14998State__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14998State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14998State__5.prototype.$tag = 5;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS16298State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS16298State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS16298State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS16298State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS16248State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS16248State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS16248State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS16248State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS4558State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS4558State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS4938State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS4938State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5078State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5078State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS8728State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS8728State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS16888State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS16888State__0.prototype.$tag = 0;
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
const _p = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
var _M0FP36vectie14moondesk_2dweb6bridge11null__value = _p;
var _M0FPB4seed = _M0FPB12random__seed();
const _bind = [];
const _tmp = _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind, 0, 0), undefined);
const _bind$2 = [];
var _M0FPC35async8internal9coroutine9scheduler = new _M0TPC35async8internal9coroutine9Scheduler(0, undefined, _tmp, _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind$2, 0, 0), undefined));
var _M0FP411moonbitlang5async8internal9coroutine9scheduler = _M0FPC35async8internal9coroutine9scheduler;
var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS430 = 1;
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
function _M0FP36vectie14moondesk_2dweb6bridge9defaultedHRPC15error5Error(item, f) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) ? f() : new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(item);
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
function _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS814(_state) {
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
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS814(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_cont_param));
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
    return _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS814(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS833(_state) {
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
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS833(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_cont_param));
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
    return _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS833(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_err));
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
function _M0FP36vectie14moondesk_2dweb6bridge17inherit__instance(base, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge9construct(base, args);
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
function _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS877(_state) {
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
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS877(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(_cont_param));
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
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS877(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(_cont_param));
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
      return _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS877(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(_payload));
    }
  }
  return _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS877(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(_err));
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
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS918(_state) {
  const _State_0 = _state;
  const v_signal = _State_0._14;
  const v_imported = _State_0._13;
  const v_navigate = _State_0._12;
  const v_project = _State_0._11;
  const v_storage_writes = _State_0._10;
  const v_requests = _State_0._9;
  const v_window_events = _State_0._8;
  const v_document_events = _State_0._7;
  const v_root = _State_0._6;
  const v_prior = _State_0._5;
  const v_initial = _State_0._4;
  const v_canonical_source = _State_0._3;
  const v_all_nodes = _State_0._2;
  const bindings = _State_0._1;
  const object_17901 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
  _M0FP36vectie14moondesk_2dweb6bridge3put(object_17901, "root", v_root);
  _M0FP36vectie14moondesk_2dweb6bridge3put(object_17901, "requests", v_requests);
  _M0FP36vectie14moondesk_2dweb6bridge3put(object_17901, "storageWrites", v_storage_writes);
  _M0FP36vectie14moondesk_2dweb6bridge3put(object_17901, "project", v_project);
  _M0FP36vectie14moondesk_2dweb6bridge3put(object_17901, "navigate", v_navigate);
  _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_17901, v_imported]);
  const _p$2 = (v_action, v_payload) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_signal, [v_action, _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_payload])]);
  _M0FP36vectie14moondesk_2dweb6bridge3put(object_17901, "signal", _p$2);
  const _p$3 = (arg_0, arg_1) => {
    const v_binding = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => v_initial);
    const v_answer = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => v_canonical_source.val);
    const _p$4 = "teach-captured-work";
    return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_signal, [_p$4, _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "binding", _1: v_binding }, { _0: "source", _1: v_answer }], 2))])]);
  };
  _M0FP36vectie14moondesk_2dweb6bridge3put(object_17901, "teach", _p$3);
  const _p$4 = (arg_0) => {
    const v_binding = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => v_initial);
    const _p$5 = "review-captured-learning";
    return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_signal, [_p$5, _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "binding", _1: v_binding }], 1))])]);
  };
  _M0FP36vectie14moondesk_2dweb6bridge3put(object_17901, "review", _p$4);
  const _p$5 = (v_tag, v_text) => {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_all_nodes.val, [v_root]);
    const _p$6 = (v_node) => {
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "tagName"), v_tag);
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$7, () => {
        const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_text, _M0FP36vectie14moondesk_2dweb6bridge7missing);
        return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$8, () => {
          const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "textContent"), v_text);
          return _p$9;
        }), () => {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "attributes");
          const _p$9 = "aria-label";
          const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$3, _M0FP36vectie14moondesk_2dweb6bridge4text(_p$9)), v_text);
          return _p$10;
        });
      });
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "find", [_p$6]);
  };
  _M0FP36vectie14moondesk_2dweb6bridge3put(object_17901, "find", _p$5);
  const _p$6 = (v_text) => {
    const _p$7 = "button";
    const v_node = _M0FP36vectie14moondesk_2dweb6bridge4call(object_17901, "find", [_p$7, v_text]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$8 = `button exists: ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_text)}`;
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "ok", [v_node, _p$8]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "disabled")]);
    const _p$9 = `button enabled: ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_text)}`;
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "equal", [_tmp$4, false, _p$9]);
    const _p$10 = "click";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_node, "fire", [_p$10]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge3put(object_17901, "click", _p$6);
  const _p$7 = (v_text, arg_1) => {
    const v_kind = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => {
      const _p$8 = "knowledge";
      return _p$8;
    });
    const _p$8 = "textarea";
    const v_detail = _M0FP36vectie14moondesk_2dweb6bridge4call(object_17901, "find", [_p$8]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "ok", [v_detail]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_detail, "value", v_text);
    const _p$9 = "input";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_detail, "fire", [_p$9]);
    const _p$10 = "select";
    const v_select = _M0FP36vectie14moondesk_2dweb6bridge4call(object_17901, "find", [_p$10]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_select, "value", v_kind);
    const _p$11 = "change";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_select, "fire", [_p$11]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge3put(object_17901, "edit", _p$7);
  const _p$8 = () => {
    const _p$9 = "keydown";
    const _p$10 = "Escape";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(v_document_events, "fire", [_p$9, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "key", _1: _p$10 }], 1))]);
  };
  _M0FP36vectie14moondesk_2dweb6bridge3put(object_17901, "escape", _p$8);
  const _p$9 = () => {
    const _p$10 = "popstate";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(v_window_events, "fire", [_p$10]);
  };
  _M0FP36vectie14moondesk_2dweb6bridge3put(object_17901, "popstate", _p$9);
  const _p$10 = () => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_prior);
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const item_19071 = _bind$5[_];
        const v_key = _M0FP36vectie14moondesk_2dweb6bridge3get(item_19071, "0");
        const v_descriptor = _M0FP36vectie14moondesk_2dweb6bridge3get(item_19071, "1");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_descriptor)) {
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "defineProperty", [_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), v_key, v_descriptor]);
        } else {
          _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_key));
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge3put(object_17901, "close", _p$10);
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(object_17901));
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS919(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS920(_state) {
  const _State_0 = _state;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
  const _p$2 = "a\\(\\s*href=url,\\s*target=Blank,\\s*escape=true,";
  const _p$3 = "";
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "match", [_cont_param, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$2, _p$3])]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
  const _p$4 = "rel\\(\"noopener noreferrer\"\\)";
  const _p$5 = "";
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "match", [_cont_param, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$4, _p$5])]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$6 = "on_click=";
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "includes", [_p$6]);
  let _tmp$7;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$7 = _ok._0;
  } else {
    return _bind$5;
  }
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "equal", [_tmp$7, false]);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS921(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$while_1 = _state$2;
        const _err_cont = _$42$while_1._1;
        const v_i = _$42$while_1._0;
        const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_i.val, 12, "<");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
          const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("Promise"), "resolve", []);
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
              const _bind$5 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS921(_cont, new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5228State__2(_cont_param, v_i, _err_cont));
              let _tmp$4;
              if (_bind$5.$tag === 1) {
                const _ok = _bind$5;
                _tmp$4 = _ok._0;
              } else {
                const _err$2 = _bind$5;
                _err = _err$2._0;
                break _L$2;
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
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5228State__2(_payload, v_i, _err_cont);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5228State__0(undefined);
          continue _L;
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._2;
        const v_i$2 = _State_2._1;
        v_i$2.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_i$2.val, 1);
        v_i$2.val;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS52211_2awhile__1(v_i$2, _err_cont$2);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS922(_state) {
  const _State_0 = _state;
  const v_ordinary_draft = _State_0._4;
  const v_h = _State_0._3;
  const v_all_nodes = _State_0._2;
  const bindings = _State_0._1;
  const _p$2 = "Keep the exact guidance";
  const _p$3 = "procedure";
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "edit", [_p$2, _p$3]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _p$4 = "form";
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$4]);
  let _tmp$2;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$2 = _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$3 = _tmp$2;
  const _p$5 = "submit";
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "fire", [_p$5]);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "body"), "workspace_id");
  const _p$6 = "book-A";
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "equal", [_tmp$5, _p$6]);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "body"), "action");
  const _p$7 = "propose";
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "equal", [_tmp$7, _p$7]);
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _ok._0;
  } else {
    return _bind$7;
  }
  const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "body"), "kind");
  const _p$8 = "procedure";
  const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "equal", [_tmp$9, _p$8]);
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _ok._0;
  } else {
    return _bind$8;
  }
  const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "body"), "detail");
  const _p$9 = "Keep the exact guidance";
  const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "equal", [_tmp$11, _p$9]);
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _ok._0;
  } else {
    return _bind$9;
  }
  const _p$10 = "book-A";
  const _p$11 = "/books/A";
  const _p$12 = "session-A";
  const _p$13 = "command-A";
  const _p$14 = "turn-1";
  const _p$15 = "item-1";
  const _p$16 = "client-1";
  const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$10, _p$11, _p$12, _p$13, _p$14, _p$15, _p$16]));
  const _bind$11 = _bind$10.len;
  const _bind$12 = _bind$10.buf;
  let _tmp$12 = 0;
  while (true) {
    const _ = _tmp$12;
    if (_ < _bind$11) {
      const item_20675 = _bind$12[_];
      const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "body"), "source"), "includes", [item_20675]);
      let _tmp$14;
      if (_bind$13.$tag === 1) {
        const _ok = _bind$13;
        _tmp$14 = _ok._0;
      } else {
        return _bind$13;
      }
      const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$13, "ok", [_tmp$14]);
      if (_bind$14.$tag === 1) {
        const _ok = _bind$14;
        _ok._0;
      } else {
        return _bind$14;
      }
      _tmp$12 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "body"), "source");
  const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
  const _p$17 = "Conversation revision: 7";
  const _p$18 = "";
  const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$13, "match", [_tmp$14, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$15, [_p$17, _p$18])]);
  if (_bind$13.$tag === 1) {
    const _ok = _bind$13;
    _ok._0;
  } else {
    return _bind$13;
  }
  const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "body"), "source");
  const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
  const _p$19 = "The saved answer\\nwith original formatting\\.";
  const _p$20 = "";
  const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$16, "match", [_tmp$17, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$18, [_p$19, _p$20])]);
  if (_bind$14.$tag === 1) {
    const _ok = _bind$14;
    _ok._0;
  } else {
    return _bind$14;
  }
  const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "ordinaryForTest"), "learning_draft"), v_ordinary_draft]);
  if (_bind$15.$tag === 1) {
    const _ok = _bind$15;
    _ok._0;
  } else {
    return _bind$15;
  }
  const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "storageWrites"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
  if (_bind$16.$tag === 1) {
    const _ok = _bind$16;
    _ok._0;
  } else {
    return _bind$16;
  }
  const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_all_nodes.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "root")]);
  let _tmp$20;
  if (_bind$17.$tag === 1) {
    const _ok = _bind$17;
    _tmp$20 = _ok._0;
  } else {
    return _bind$17;
  }
  const _tmp$21 = _tmp$20;
  const _p$21 = (v_node) => {
    const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "values", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "attributes")]);
    const _p$22 = (v_value) => {
      const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [v_value]);
      const _p$23 = "The saved answer";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$23, "includes", [_p$23]);
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$22, "some", [_p$22]);
  };
  const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$21, "some", [_p$21]);
  let _tmp$22;
  if (_bind$18.$tag === 1) {
    const _ok = _bind$18;
    _tmp$22 = _ok._0;
  } else {
    return _bind$18;
  }
  const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$19, "equal", [_tmp$22, false]);
  if (_bind$19.$tag === 1) {
    const _ok = _bind$19;
    _ok._0;
  } else {
    return _bind$19;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS923(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_h = _State_0._1;
      const _cont_param = _State_0._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "close", []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      if (_cont_param.$tag === 1) {
      } else {
        const _Err = _cont_param;
        const _cause = _Err._0;
        _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._6;
      const _cont = _State_1._5;
      const v_runtime_text = _State_1._4;
      const v_empty_journal = _State_1._3;
      const v_all_nodes = _State_1._2;
      const bindings = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _p$2 = "preference";
        const _tmp$3 = { _0: "kind", _1: _p$2 };
        const _p$3 = "ordinary draft";
        const _tmp$4 = { _0: "detail", _1: _p$3 };
        const _p$4 = "";
        const v_ordinary_draft = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, { _0: "source", _1: _p$4 }], 3));
        _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "ordinaryForTest"), "learning_draft", v_ordinary_draft);
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "teach", []);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "url");
        const _p$5 = "/api/learning-proposals?workspace_id=book-A";
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "equal", [_tmp$6, _p$5]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_runtime_text, [_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "root")]);
        let _tmp$8;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$8 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$9 = _tmp$8;
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$6 = "Learning destination: book-A · \\/books\\/A";
        const _p$7 = "";
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "match", [_tmp$9, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$10, [_p$6, _p$7])]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_runtime_text, [_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "root")]);
        let _tmp$12;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$12 = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$13 = _tmp$12;
        const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$8 = "full-page reload.*discards unsaved drafts";
        const _p$9 = "";
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$11, "match", [_tmp$13, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$14, [_p$8, _p$9])]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_runtime_text, [_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "root")]);
        let _tmp$16;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$16 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$17 = _tmp$16;
        const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$10 = "Refresh exact work.*discards unsaved drafts";
        const _p$11 = "";
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$15, "match", [_tmp$17, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$18, [_p$10, _p$11])]);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_runtime_text, [_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "root")]);
        let _tmp$20;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$20 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$21 = _tmp$20;
        const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$12 = "starting a follow-up.*discards unsaved drafts";
        const _p$13 = "";
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$19, "match", [_tmp$21, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$22, [_p$12, _p$13])]);
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_all_nodes.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "root")]);
        let _tmp$24;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$24 = _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$25 = _tmp$24;
        const _p$14 = (v_node) => {
          const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "attributes"), "role");
          const _p$15 = "tablist";
          const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$26, _p$15);
          return _p$16;
        };
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$25, "some", [_p$14]);
        let _tmp$26;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$26 = _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$23, "equal", [_tmp$26, false]);
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _ok._0;
        } else {
          return _bind$16;
        }
        const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_runtime_text, [_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "root")]);
        let _tmp$28;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$28 = _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$29 = _tmp$28;
        const _p$15 = "Document tools";
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$29, "includes", [_p$15]);
        let _tmp$30;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$30 = _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$27, "equal", [_tmp$30, false]);
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_empty_journal.val, [_cont_param]);
        let _tmp$31;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$31 = _ok._0;
        } else {
          return _bind$20;
        }
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$31, (_cont_param$2) => {
          let _err;
          _L: {
            const _bind$22 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5488State__0(_cont_param$2, bindings, v_all_nodes, _cont_param, v_ordinary_draft));
            let _bind$23;
            if (_bind$22.$tag === 1) {
              const _ok = _bind$22;
              _bind$23 = _ok._0;
            } else {
              const _err$2 = _bind$22;
              _err = _err$2._0;
              break _L;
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
        let _tmp$32;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$32 = _ok._0;
        } else {
          return _bind$21;
        }
        const _tmp$33 = _tmp$32;
        if (_tmp$33.$tag === 1) {
          const _Some = _tmp$33;
          const _payload = _Some._0;
          return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5488State__0(_payload, bindings, v_all_nodes, _cont_param, v_ordinary_draft));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS923(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5438State__0(_cont_param$2, _cont_param));
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$4;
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
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5438State__0(_payload, _cont_param);
        continue;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS924(_state) {
  const _State_0 = _state;
  const v_h = _State_0._4;
  const v_canonical_source = _State_0._3;
  const v_canonical_binding = _State_0._2;
  const bindings = _State_0._1;
  const _p$2 = "Typed before repaint";
  const _p$3 = "capability";
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "edit", [_p$2, _p$3]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "renderForTest", []);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$4 = "textarea";
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$4]);
  let _tmp$3;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$3 = _ok._0;
  } else {
    return _bind$5;
  }
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$3, "value");
  const _p$5 = "Typed before repaint";
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "equal", [_tmp$4, _p$5]);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$6 = "select";
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$6]);
  let _tmp$6;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _tmp$6 = _ok._0;
  } else {
    return _bind$7;
  }
  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$6, "value");
  const _p$7 = "capability";
  const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "equal", [_tmp$7, _p$7]);
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _ok._0;
  } else {
    return _bind$8;
  }
  const _p$8 = "×";
  const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "click", [_p$8]);
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _ok._0;
  } else {
    return _bind$9;
  }
  const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$9 = "form";
  const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$9]);
  let _tmp$9;
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _tmp$9 = _ok._0;
  } else {
    return _bind$10;
  }
  const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "equal", [_tmp$9, _M0FP36vectie14moondesk_2dweb6bridge7missing]);
  if (_bind$11.$tag === 1) {
    const _ok = _bind$11;
    _ok._0;
  } else {
    return _bind$11;
  }
  const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "teach", []);
  if (_bind$12.$tag === 1) {
    const _ok = _bind$12;
    _ok._0;
  } else {
    return _bind$12;
  }
  const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$10 = "textarea";
  const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$10]);
  let _tmp$11;
  if (_bind$13.$tag === 1) {
    const _ok = _bind$13;
    _tmp$11 = _ok._0;
  } else {
    return _bind$13;
  }
  const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$11, "value");
  const _p$11 = "Typed before repaint";
  const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "equal", [_tmp$12, _p$11]);
  if (_bind$14.$tag === 1) {
    const _ok = _bind$14;
    _ok._0;
  } else {
    return _bind$14;
  }
  const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "escape", []);
  if (_bind$15.$tag === 1) {
    const _ok = _bind$15;
    _ok._0;
  } else {
    return _bind$15;
  }
  const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$12 = "form";
  const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$12]);
  let _tmp$14;
  if (_bind$16.$tag === 1) {
    const _ok = _bind$16;
    _tmp$14 = _ok._0;
  } else {
    return _bind$16;
  }
  const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$13, "equal", [_tmp$14, _M0FP36vectie14moondesk_2dweb6bridge7missing]);
  if (_bind$17.$tag === 1) {
    const _ok = _bind$17;
    _ok._0;
  } else {
    return _bind$17;
  }
  const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "teach", []);
  if (_bind$18.$tag === 1) {
    const _ok = _bind$18;
    _ok._0;
  } else {
    return _bind$18;
  }
  const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$13 = "textarea";
  const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$13]);
  let _tmp$16;
  if (_bind$19.$tag === 1) {
    const _ok = _bind$19;
    _tmp$16 = _ok._0;
  } else {
    return _bind$19;
  }
  const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$16, "value");
  const _p$14 = "Typed before repaint";
  const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$15, "equal", [_tmp$17, _p$14]);
  if (_bind$20.$tag === 1) {
    const _ok = _bind$20;
    _ok._0;
  } else {
    return _bind$20;
  }
  const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_canonical_binding.val, []);
  let _tmp$18;
  if (_bind$21.$tag === 1) {
    const _ok = _bind$21;
    _tmp$18 = _ok._0;
  } else {
    return _bind$21;
  }
  const _tmp$19 = _tmp$18;
  const object_22022 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
  _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_22022, v_canonical_source.val]);
  const _p$15 = "item-2";
  _M0FP36vectie14moondesk_2dweb6bridge3put(object_22022, "item_id", _p$15);
  const _p$16 = "Different saved answer";
  _M0FP36vectie14moondesk_2dweb6bridge3put(object_22022, "content", _p$16);
  const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "teach", [_tmp$19, object_22022]);
  if (_bind$22.$tag === 1) {
    const _ok = _bind$22;
    _ok._0;
  } else {
    return _bind$22;
  }
  const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$17 = "textarea";
  const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$17]);
  let _tmp$21;
  if (_bind$23.$tag === 1) {
    const _ok = _bind$23;
    _tmp$21 = _ok._0;
  } else {
    return _bind$23;
  }
  const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$21, "value");
  const _p$18 = "";
  const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$20, "equal", [_tmp$22, _p$18]);
  if (_bind$24.$tag === 1) {
    const _ok = _bind$24;
    _ok._0;
  } else {
    return _bind$24;
  }
  const _p$19 = "Second lesson";
  const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "edit", [_p$19]);
  if (_bind$25.$tag === 1) {
    const _ok = _bind$25;
    _ok._0;
  } else {
    return _bind$25;
  }
  const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "teach", []);
  if (_bind$26.$tag === 1) {
    const _ok = _bind$26;
    _ok._0;
  } else {
    return _bind$26;
  }
  const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$20 = "textarea";
  const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$20]);
  let _tmp$24;
  if (_bind$27.$tag === 1) {
    const _ok = _bind$27;
    _tmp$24 = _ok._0;
  } else {
    return _bind$27;
  }
  const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$24, "value");
  const _p$21 = "Typed before repaint";
  const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$23, "equal", [_tmp$25, _p$21]);
  if (_bind$28.$tag === 1) {
    const _ok = _bind$28;
    _ok._0;
  } else {
    return _bind$28;
  }
  const _p$22 = "Cancel";
  const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "click", [_p$22]);
  if (_bind$29.$tag === 1) {
    const _ok = _bind$29;
    _ok._0;
  } else {
    return _bind$29;
  }
  const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$23 = "form";
  const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$23]);
  let _tmp$27;
  if (_bind$30.$tag === 1) {
    const _ok = _bind$30;
    _tmp$27 = _ok._0;
  } else {
    return _bind$30;
  }
  const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$26, "equal", [_tmp$27, _M0FP36vectie14moondesk_2dweb6bridge7missing]);
  if (_bind$31.$tag === 1) {
    const _ok = _bind$31;
    _ok._0;
  } else {
    return _bind$31;
  }
  const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "teach", []);
  if (_bind$32.$tag === 1) {
    const _ok = _bind$32;
    _ok._0;
  } else {
    return _bind$32;
  }
  const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$24 = "textarea";
  const _bind$33 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$24]);
  let _tmp$29;
  if (_bind$33.$tag === 1) {
    const _ok = _bind$33;
    _tmp$29 = _ok._0;
  } else {
    return _bind$33;
  }
  const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$29, "value");
  const _p$25 = "";
  const _bind$34 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$28, "equal", [_tmp$30, _p$25]);
  if (_bind$34.$tag === 1) {
    const _ok = _bind$34;
    _ok._0;
  } else {
    return _bind$34;
  }
  const _bind$35 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_canonical_binding.val, []);
  let _tmp$31;
  if (_bind$35.$tag === 1) {
    const _ok = _bind$35;
    _tmp$31 = _ok._0;
  } else {
    return _bind$35;
  }
  const _tmp$32 = _tmp$31;
  const object_22415 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
  _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_22415, v_canonical_source.val]);
  const _p$26 = "item-2";
  _M0FP36vectie14moondesk_2dweb6bridge3put(object_22415, "item_id", _p$26);
  const _p$27 = "Different saved answer";
  _M0FP36vectie14moondesk_2dweb6bridge3put(object_22415, "content", _p$27);
  const _bind$36 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "teach", [_tmp$32, object_22415]);
  if (_bind$36.$tag === 1) {
    const _ok = _bind$36;
    _ok._0;
  } else {
    return _bind$36;
  }
  const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$28 = "textarea";
  const _bind$37 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$28]);
  let _tmp$34;
  if (_bind$37.$tag === 1) {
    const _ok = _bind$37;
    _tmp$34 = _ok._0;
  } else {
    return _bind$37;
  }
  const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$34, "value");
  const _p$29 = "Second lesson";
  const _bind$38 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$33, "equal", [_tmp$35, _p$29]);
  if (_bind$38.$tag === 1) {
    const _ok = _bind$38;
    _ok._0;
  } else {
    return _bind$38;
  }
  const _bind$39 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), "length"), 1]);
  if (_bind$39.$tag === 1) {
    const _ok = _bind$39;
    _ok._0;
  } else {
    return _bind$39;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS925(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_h = _State_0._1;
      const _cont_param = _State_0._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "close", []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      if (_cont_param.$tag === 1) {
      } else {
        const _Err = _cont_param;
        const _cause = _Err._0;
        _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._6;
      const _cont = _State_1._5;
      const v_empty_journal = _State_1._4;
      const v_canonical_source = _State_1._3;
      const v_canonical_binding = _State_1._2;
      const bindings = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "teach", []);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_empty_journal.val, [_cont_param]);
        let _tmp$3;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$3 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param$2) => {
          let _err;
          _L: {
            const _bind$7 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS924(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5968State__0(_cont_param$2, bindings, v_canonical_binding, v_canonical_source, _cont_param));
            let _bind$8;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _bind$8 = _ok._0;
            } else {
              const _err$2 = _bind$7;
              _err = _err$2._0;
              break _L;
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
          return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS924(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5968State__0(_payload, bindings, v_canonical_binding, v_canonical_source, _cont_param));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS925(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5918State__0(_cont_param$2, _cont_param));
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$4;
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
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5918State__0(_payload, _cont_param);
        continue;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS926(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_h = _State_0._3;
        const v_runtime_text = _State_0._2;
        const bindings = _State_0._1;
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$2 = "form";
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$2]);
        let _tmp$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge7missing]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_runtime_text, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "root")]);
        let _tmp$6;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$6 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$7 = _tmp$6;
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$3 = "previously submitted proposal is saved";
        const _p$4 = "";
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "match", [_tmp$7, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$8, [_p$3, _p$4])]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests");
        const _p$5 = (v_request) => {
          const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_request, "options"), "method");
          const _p$6 = "POST";
          const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$11, _p$6);
          return _p$7;
        };
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "filter", [_p$5]);
        let _tmp$11;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$11 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$11, "length"), 1]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._8;
        const _cont = _State_1._7;
        const v_submitted = _State_1._6;
        const v_form = _State_1._5;
        const v_h$2 = _State_1._4;
        const v_runtime_text$2 = _State_1._3;
        const v_settle_learning = _State_1._2;
        const bindings$2 = _State_1._1;
        const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _p$6 = "textarea";
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h$2, "find", [_p$6]);
        let _tmp$13;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$13 = _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$12, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$13, "value"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_submitted, "detail")]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_runtime_text$2, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "root")]);
        let _tmp$15;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$15 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$16 = _tmp$15;
        const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$7 = "nothing is automatically resubmitted";
        const _p$8 = "";
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$14, "match", [_tmp$16, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$17, [_p$7, _p$8])]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _p$9 = "submit";
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_form, "fire", [_p$9]);
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h$2, "renderForTest", []);
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h$2, "escape", []);
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h$2, "teach", []);
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "requests"), "length"), 2]);
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _p$10 = "button";
        const _p$11 = "Save for review";
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h$2, "find", [_p$10, _p$11]);
        let _tmp$19;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$19 = _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$18, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$19, "disabled"), true]);
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        const _p$12 = "Reload";
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h$2, "click", [_p$12]);
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _ok._0;
        } else {
          return _bind$20;
        }
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "requests"), "length"), 3]);
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _ok._0;
        } else {
          return _bind$21;
        }
        const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(2));
        const _p$13 = "book-A";
        const _tmp$21 = { _0: "workspace_id", _1: _p$13 };
        const object_23783 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_23783, v_submitted]);
        const _p$14 = "saved-on-server";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_23783, "id", _p$14);
        const _p$15 = "proposed";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_23783, "status", _p$15);
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$20, "succeed", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$21, { _0: "proposals", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([object_23783]) }], 2))]);
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_settle_learning.val, []);
        let _tmp$22;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$22 = _ok._0;
        } else {
          return _bind$23;
        }
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$22, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$25 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS6448State__0(_cont_param, bindings$2, v_runtime_text$2, v_h$2));
            let _bind$26;
            if (_bind$25.$tag === 1) {
              const _ok = _bind$25;
              _bind$26 = _ok._0;
            } else {
              const _err$2 = _bind$25;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$26 === undefined) {
              return;
            } else {
              const _Some = _bind$26;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$23;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$23 = _ok._0;
        } else {
          return _bind$24;
        }
        const _tmp$24 = _tmp$23;
        if (_tmp$24.$tag === 1) {
          const _Some = _tmp$24;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS6448State__0(_payload, bindings$2, v_runtime_text$2, v_h$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._8;
        const _cont$2 = _State_2._7;
        const v_h$3 = _State_2._6;
        const v_runtime_text$3 = _State_2._5;
        const v_canonical_source = _State_2._4;
        const v_canonical_binding = _State_2._3;
        const v_settle_learning$2 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _p$16 = "A lesson that may already be saved";
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h$3, "edit", [_p$16]);
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _ok._0;
        } else {
          return _bind$25;
        }
        const _p$17 = "form";
        const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h$3, "find", [_p$17]);
        let v_form$2;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          v_form$2 = _ok._0;
        } else {
          return _bind$26;
        }
        const _p$18 = "submit";
        const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_form$2, "fire", [_p$18]);
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _ok._0;
        } else {
          return _bind$27;
        }
        const v_submitted$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "body");
        const _p$19 = "submit";
        const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_form$2, "fire", [_p$19]);
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _ok._0;
        } else {
          return _bind$28;
        }
        const _p$20 = "captured-learning-reload";
        const _p$21 = "canonical-A-1";
        const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h$3, "emitForTest", [_p$20, _p$21]);
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _ok._0;
        } else {
          return _bind$29;
        }
        const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_canonical_binding.val, []);
        let _tmp$25;
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _tmp$25 = _ok._0;
        } else {
          return _bind$30;
        }
        const _tmp$26 = _tmp$25;
        const object_23185 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_23185, v_canonical_source.val]);
        const _p$22 = "other";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_23185, "item_id", _p$22);
        const _p$23 = "Other";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_23185, "content", _p$23);
        const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h$3, "teach", [_tmp$26, object_23185]);
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _ok._0;
        } else {
          return _bind$31;
        }
        const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "requests"), "length"), 2]);
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _ok._0;
        } else {
          return _bind$32;
        }
        const _bind$33 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "fail", []);
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          _ok._0;
        } else {
          return _bind$33;
        }
        const _bind$34 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_settle_learning$2.val, []);
        let _tmp$27;
        if (_bind$34.$tag === 1) {
          const _ok = _bind$34;
          _tmp$27 = _ok._0;
        } else {
          return _bind$34;
        }
        const _bind$35 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$27, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$36 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS6448State__1(_cont_param, bindings$3, v_settle_learning$2, v_runtime_text$3, v_h$3, v_form$2, v_submitted$2, _cont$2, _err_cont$2));
            let _bind$37;
            if (_bind$36.$tag === 1) {
              const _ok = _bind$36;
              _bind$37 = _ok._0;
            } else {
              const _err$2 = _bind$36;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$37 === undefined) {
              return;
            } else {
              const _Some = _bind$37;
              const _payload = _Some;
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$28;
        if (_bind$35.$tag === 1) {
          const _ok = _bind$35;
          _tmp$28 = _ok._0;
        } else {
          return _bind$35;
        }
        const _tmp$29 = _tmp$28;
        if (_tmp$29.$tag === 1) {
          const _Some = _tmp$29;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS6448State__1(_payload, bindings$3, v_settle_learning$2, v_runtime_text$3, v_h$3, v_form$2, v_submitted$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS927(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_h = _State_0._1;
      const _cont_param = _State_0._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "close", []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      if (_cont_param.$tag === 1) {
      } else {
        const _Err = _cont_param;
        const _cause = _Err._0;
        _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._8;
      const _cont = _State_1._7;
      const v_runtime_text = _State_1._6;
      const v_empty_journal = _State_1._5;
      const v_canonical_source = _State_1._4;
      const v_canonical_binding = _State_1._3;
      const v_settle_learning = _State_1._2;
      const bindings = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "teach", []);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _p$2 = "captured-learning-reload";
        const _p$3 = "canonical-A-1";
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "emitForTest", [_p$2, _p$3]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "requests"), "length"), 1]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_empty_journal.val, [_cont_param]);
        let _tmp$3;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$3 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param$2) => {
          let _err;
          _L: {
            const _bind$9 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS6448State__2(_cont_param$2, bindings, v_settle_learning, v_canonical_binding, v_canonical_source, v_runtime_text, _cont_param, _cont$2, _err_cont$2));
            let _bind$10;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _bind$10 = _ok._0;
            } else {
              const _err$2 = _bind$9;
              _err = _err$2._0;
              break _L;
            }
            if (_bind$10 === undefined) {
              return;
            } else {
              const _Some = _bind$10;
              const _payload = _Some;
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$4;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$4 = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$5 = _tmp$4;
        if (_tmp$5.$tag === 1) {
          const _Some = _tmp$5;
          const _payload = _Some._0;
          return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS6448State__2(_payload, bindings, v_settle_learning, v_canonical_binding, v_canonical_source, v_runtime_text, _cont_param, _cont$2, _err_cont$2));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS927(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS6398State__0(_cont_param$2, _cont_param));
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$4;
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
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS6398State__0(_payload, _cont_param);
        continue;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS928(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_form = _State_0._4;
      const v_h = _State_0._3;
      const v_change = _State_0._2;
      const bindings = _State_0._1;
      const _p$2 = "submit";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_form, "fire", [_p$2]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), "length"), 2, v_change]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "capturedForTest", []);
      let _tmp$4;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$4 = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$4, "learning_proposals"), "length"), 0, v_change]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "renderForTest", []);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "capturedForTest", []);
      let _tmp$6;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$6 = _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "equal", [_tmp$6, _M0FP36vectie14moondesk_2dweb6bridge11null__value, v_change]);
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$3 = "form";
      const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$3]);
      let _tmp$8;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$8 = _ok._0;
      } else {
        return _bind$10;
      }
      const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "equal", [_tmp$8, _M0FP36vectie14moondesk_2dweb6bridge7missing, v_change]);
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _ok._0;
      } else {
        return _bind$11;
      }
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._7;
      const _cont = _State_1._6;
      const v_h = _State_1._5;
      const v_change = _State_1._4;
      const v_canonical_binding = _State_1._3;
      const v_settle_learning = _State_1._2;
      const bindings = _State_1._1;
      const _p$2 = "A bound lesson";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "edit", [_p$2]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _p$3 = "form";
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$3]);
      let v_form;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        v_form = _ok._0;
      } else {
        return _bind$4;
      }
      const _p$4 = "submit";
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_form, "fire", [_p$4]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const object_24528 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_24528, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "body")]);
      const _p$5 = "stale-save";
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_24528, "id", _p$5);
      const _p$6 = "proposed";
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_24528, "status", _p$6);
      const _p$7 = "generation";
      const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_change, _p$7);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
        const _tmp$3 = v_canonical_binding.val;
        const _p$9 = "A";
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_p$9, 2]);
        let _tmp$4;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$4 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "project", [_tmp$4]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
      }
      const _p$9 = "navigation";
      const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_change, _p$9);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$10)) {
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "location");
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "location"), "search");
        const _p$11 = "work_run=run-A";
        const _p$12 = "work_run=newer-run";
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "replace", [_p$11, _p$12]);
        let _tmp$5;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$5 = _ok._0;
        } else {
          return _bind$6;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "search", _tmp$5);
      }
      const _p$11 = "output";
      const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_change, _p$11);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$12)) {
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "location");
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "location"), "search");
        const _p$13 = "&work_output_command=other-command";
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "search", _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$4, _p$13));
      }
      const _p$13 = "exit";
      const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_change, _p$13);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$14)) {
        const _tmp$3 = { _0: "active", _1: false };
        const _p$15 = "inactive";
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "project", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, { _0: "phase", _1: _p$15 }, { _0: "generation", _1: 2 }], 3))]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
      }
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "succeed", [object_24528]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_settle_learning.val, []);
      let _tmp$3;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$3 = _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param) => {
        let _err;
        _L: {
          const _bind$9 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS928(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS7288State__0(_cont_param, bindings, v_change, v_h, v_form));
          let _bind$10;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _bind$10 = _ok._0;
          } else {
            const _err$2 = _bind$9;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$10 === undefined) {
            return;
          } else {
            const _Some = _bind$10;
            const _payload = _Some;
            _cont(_payload);
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$4;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$4 = _ok._0;
      } else {
        return _bind$8;
      }
      const _tmp$5 = _tmp$4;
      if (_tmp$5.$tag === 1) {
        const _Some = _tmp$5;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS7288State__0(_payload, bindings, v_change, v_h, v_form);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS929(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._8;
        const _bind$3 = _$42$for_1._7;
        const _bind$4 = _$42$for_1._6;
        const v_empty_journal = _$42$for_1._5;
        const v_captured_harness = _$42$for_1._4;
        const v_canonical_binding = _$42$for_1._3;
        const v_settle_learning = _$42$for_1._2;
        const bindings = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$4) {
          const item_24254 = _bind$3[_];
          const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_captured_harness.val, []);
          let _tmp$3;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$3 = _ok._0;
          } else {
            return _bind$5;
          }
          const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$7 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS929(_cont, new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS7228State__3(_cont_param, bindings, v_settle_learning, v_canonical_binding, v_captured_harness, v_empty_journal, item_24254, _, _bind$4, _bind$3, _cont, _err_cont));
              let _tmp$4;
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _tmp$4 = _ok._0;
              } else {
                const _err$2 = _bind$7;
                _err = _err$2._0;
                break _L$2;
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
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS7228State__3(_payload, bindings, v_settle_learning, v_canonical_binding, v_captured_harness, v_empty_journal, item_24254, _, _bind$4, _bind$3, _cont, _err_cont);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS7228State__0(undefined);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._10;
        const _bind$5 = _State_2._9;
        const _bind$6 = _State_2._8;
        const _$2 = _State_2._7;
        const v_h = _State_2._6;
        const v_empty_journal$2 = _State_2._5;
        const v_captured_harness$2 = _State_2._4;
        const v_canonical_binding$2 = _State_2._3;
        const v_settle_learning$2 = _State_2._2;
        const bindings$2 = _State_2._1;
        const _cont_param = _State_2._0;
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "close", []);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        if (_cont_param.$tag === 1) {
        } else {
          const _Err = _cont_param;
          const _cause = _Err._0;
          _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS7229_2afor__1(_$2 + 1 | 0, bindings$2, v_settle_learning$2, v_canonical_binding$2, v_captured_harness$2, v_empty_journal$2, _bind$6, _bind$5, _err_cont$2);
        continue _L;
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._11;
        const _cont$2 = _State_3._10;
        const _bind$8 = _State_3._9;
        const _bind$9 = _State_3._8;
        const _$3 = _State_3._7;
        const v_change = _State_3._6;
        const v_empty_journal$3 = _State_3._5;
        const v_captured_harness$3 = _State_3._4;
        const v_canonical_binding$3 = _State_3._3;
        const v_settle_learning$3 = _State_3._2;
        const bindings$3 = _State_3._1;
        const _cont_param$2 = _State_3._0;
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$3, _err_cont$4) => {
          const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$2, "teach", []);
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _ok._0;
          } else {
            return _bind$11;
          }
          const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_empty_journal$3.val, [_cont_param$2]);
          let _tmp$3;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _tmp$3 = _ok._0;
          } else {
            return _bind$12;
          }
          const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$14 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS928(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS7288State__1(_cont_param$3, bindings$3, v_settle_learning$3, v_canonical_binding$3, v_change, _cont_param$2, _cont$3, _err_cont$4));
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
            _err_cont$4(_err);
          }, _err_cont$4);
          let _tmp$4;
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _tmp$4 = _ok._0;
          } else {
            return _bind$13;
          }
          const _tmp$5 = _tmp$4;
          if (_tmp$5.$tag === 1) {
            const _Some = _tmp$5;
            const _payload = _Some._0;
            return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS928(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS7288State__1(_payload, bindings$3, v_settle_learning$3, v_canonical_binding$3, v_change, _cont_param$2, _cont$3, _err_cont$4));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$11 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS929(_cont, new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS7228State__2(_cont_param$3, bindings$3, v_settle_learning$3, v_canonical_binding$3, v_captured_harness$3, v_empty_journal$3, _cont_param$2, _$3, _bind$9, _bind$8, _err_cont$3));
            let _tmp$3;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$11;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$4 = _tmp$3;
            if (_tmp$4.$tag === 1) {
              const _Some = _tmp$4;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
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
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS7228State__2(_payload, bindings$3, v_settle_learning$3, v_canonical_binding$3, v_captured_harness$3, v_empty_journal$3, _cont_param$2, _$3, _bind$9, _bind$8, _err_cont$3);
          continue _L;
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS930(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_h = _State_0._3;
      const v_canonical_binding = _State_0._2;
      const bindings = _State_0._1;
      const _p$2 = "Do not revive after departure";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "edit", [_p$2]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "location");
      const _p$3 = "";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "search", _p$3);
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "popstate", []);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "capturedForTest", []);
      let _tmp$5;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$5 = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "equal", [_tmp$5, _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_canonical_binding.val, []);
      let _tmp$6;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$6 = _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "navigate", [_tmp$6]);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "popstate", []);
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _ok._0;
      } else {
        return _bind$9;
      }
      const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "teach", []);
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _ok._0;
      } else {
        return _bind$10;
      }
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$4 = "textarea";
      const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$4]);
      let _tmp$8;
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _tmp$8 = _ok._0;
      } else {
        return _bind$11;
      }
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$8, "value");
      const _p$5 = "";
      const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "equal", [_tmp$9, _p$5]);
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        _ok._0;
      } else {
        return _bind$12;
      }
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._6;
      const _cont = _State_1._5;
      const v_h = _State_1._4;
      const v_empty_journal = _State_1._3;
      const v_canonical_binding = _State_1._2;
      const bindings = _State_1._1;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "capturedForTest", []);
      let _tmp$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$4 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$4, "learning_proposals"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_canonical_binding.val, []);
      let _tmp$5;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$5 = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "project", [_tmp$5]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_canonical_binding.val, []);
      let _tmp$6;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$6 = _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "navigate", [_tmp$6]);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "teach", []);
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _ok._0;
      } else {
        return _bind$9;
      }
      const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_empty_journal.val, [v_h, 2]);
      let _tmp$7;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$7 = _ok._0;
      } else {
        return _bind$10;
      }
      const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$7, (_cont_param) => {
        let _err;
        _L: {
          const _bind$12 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS8168State__0(_cont_param, bindings, v_canonical_binding, v_h));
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
            _cont(_payload);
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$8;
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _tmp$8 = _ok._0;
      } else {
        return _bind$11;
      }
      const _tmp$9 = _tmp$8;
      if (_tmp$9.$tag === 1) {
        const _Some = _tmp$9;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS8168State__0(_payload, bindings, v_canonical_binding, v_h);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS931(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_h = _State_0._1;
      const _cont_param = _State_0._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "close", []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      if (_cont_param.$tag === 1) {
      } else {
        const _Err = _cont_param;
        const _cause = _Err._0;
        _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._5;
      const _cont = _State_1._4;
      const v_empty_journal = _State_1._3;
      const v_canonical_binding = _State_1._2;
      const bindings = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "teach", []);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$3 = v_canonical_binding.val;
        const _p$2 = "B";
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_p$2, 2]);
        let v_next;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          v_next = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "project", [v_next]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "navigate", [v_next]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "review", [v_next]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "url");
        const _p$3 = "/api/learning-proposals?workspace_id=book-B";
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "equal", [_tmp$5, _p$3]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(0));
        const _p$4 = "book-A";
        const _tmp$7 = { _0: "workspace_id", _1: _p$4 };
        const _p$5 = "book-A";
        const _tmp$8 = { _0: "workspace_id", _1: _p$5 };
        const _p$6 = "late";
        const _tmp$9 = { _0: "id", _1: _p$6 };
        const _p$7 = "proposed";
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "succeed", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, { _0: "proposals", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, _tmp$9, { _0: "status", _1: _p$7 }], 3))]) }], 2))]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$10 = v_empty_journal.val;
        const _p$8 = "book-B";
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$10, [_cont_param, 1, _p$8]);
        let _tmp$11;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$11 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$11, (_cont_param$2) => {
          let _err;
          _L: {
            const _bind$13 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS8168State__1(_cont_param$2, bindings, v_canonical_binding, v_empty_journal, _cont_param, _cont$2, _err_cont$2));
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
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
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
          return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS8168State__1(_payload, bindings, v_canonical_binding, v_empty_journal, _cont_param, _cont$2, _err_cont$2));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS931(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS8118State__0(_cont_param$2, _cont_param));
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$4;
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
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS8118State__0(_payload, _cont_param);
        continue;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS932(_state) {
  const _State_0 = _state;
  const v_canonical_source = _State_0._3;
  const v_canonical_binding = _State_0._2;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  const outcome = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
    const _p$2 = "other";
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workspace_id", _1: _p$2 }], 1));
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "generation", _1: 9 }], 1));
    const _p$3 = "old";
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "binding_key", _1: _p$3 }], 1));
    const _p$4 = "/other";
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "book_root", _1: _p$4 }], 1));
    const _p$5 = "other";
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "session_id", _1: _p$5 }], 1));
    const _p$6 = "other";
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "original_command_id", _1: _p$6 }], 1));
    const _p$7 = "other";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "output_hint", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "command_id", _1: _p$7 }], 1)) }], 1))]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$8 = 0;
    while (true) {
      const _ = _tmp$8;
      if (_ < _bind$4) {
        const item_26524 = _bind$5[_];
        const object_26777 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_26777, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_canonical_binding.val, [])]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_26777, item_26524]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(_cont_param, "teach", [object_26777]);
        _tmp$8 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$8 = "";
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "turn_id", _1: _p$8 }], 1));
    const _p$9 = "";
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "command_id", _1: _p$9 }], 1));
    const _p$10 = "   ";
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$9, _tmp$10, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "content", _1: _p$10 }], 1)), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "content", _1: _M0FP36vectie14moondesk_2dweb6bridge11null__value }], 1))]));
    const _bind$7 = _bind$6.len;
    const _bind$8 = _bind$6.buf;
    let _tmp$11 = 0;
    while (true) {
      const _ = _tmp$11;
      if (_ < _bind$7) {
        const item_26820 = _bind$8[_];
        const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_canonical_binding.val, []);
        const object_26956 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_26956, v_canonical_source.val]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_26956, item_26820]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(_cont_param, "teach", [_tmp$12, object_26956]);
        _tmp$11 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$11 = "teach-captured-work";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_cont_param, "signal", [_p$11, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "binding", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_canonical_binding.val, []) }, { _0: "source", _1: _M0FP36vectie14moondesk_2dweb6bridge11null__value }], 2))]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "requests"), "length"), 0]);
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$12 = "form";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "equal", [_M0FP36vectie14moondesk_2dweb6bridge4call(_cont_param, "find", [_p$12]), _M0FP36vectie14moondesk_2dweb6bridge7missing]);
    return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
  });
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "close", []);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  if (outcome.$tag === 1) {
  } else {
    const _Err = outcome;
    const _cause = _Err._0;
    _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS933(_state) {
  const _State_0 = _state;
  const v_h = _State_0._2;
  const bindings = _State_0._1;
  const _p$2 = "Long answer lesson";
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "edit", [_p$2]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _p$3 = "form";
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$3]);
  let _tmp$2;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$2 = _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$3 = _tmp$2;
  const _p$4 = "submit";
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "fire", [_p$4]);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  const v_provenance = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "body"), "source");
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_provenance, "length"), 8000, "<=");
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "ok", [_p$5]);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
  const _p$6 = "Source command: \"follow-up-9\"";
  const _p$7 = "";
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "match", [v_provenance, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_p$6, _p$7])]);
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _ok._0;
  } else {
    return _bind$7;
  }
  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
  const _p$8 = "Continuation: \"continuation-9\"";
  const _p$9 = "";
  const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "match", [v_provenance, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$8, [_p$8, _p$9])]);
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _ok._0;
  } else {
    return _bind$8;
  }
  const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
  const _p$10 = "Answer excerpt truncated; source identity retained";
  const _p$11 = "";
  const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "match", [v_provenance, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$10, [_p$10, _p$11])]);
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _ok._0;
  } else {
    return _bind$9;
  }
  const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
  const _p$12 = "[\\uD800-\\uDBFF]\\n\\[Answer excerpt";
  const _p$13 = "";
  const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$12, [_p$12, _p$13]), "test", [v_provenance]);
  let _tmp$13;
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _tmp$13 = _ok._0;
  } else {
    return _bind$10;
  }
  const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$11, "equal", [_tmp$13, false]);
  if (_bind$11.$tag === 1) {
    const _ok = _bind$11;
    _ok._0;
  } else {
    return _bind$11;
  }
  const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "body"), "workspace_id");
  const _p$14 = "book-A";
  const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$14, "equal", [_tmp$15, _p$14]);
  if (_bind$12.$tag === 1) {
    const _ok = _bind$12;
    _ok._0;
  } else {
    return _bind$12;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS934(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_h = _State_0._1;
      const _cont_param = _State_0._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "close", []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      if (_cont_param.$tag === 1) {
      } else {
        const _Err = _cont_param;
        const _cause = _Err._0;
        _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._6;
      const _cont = _State_1._5;
      const v_empty_journal = _State_1._4;
      const v_canonical_source = _State_1._3;
      const v_canonical_binding = _State_1._2;
      const bindings = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_canonical_binding.val, []);
        let _tmp$3;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$3 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$4 = _tmp$3;
        const object_27378 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_27378, v_canonical_source.val]);
        const _p$2 = "";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_27378, "item_id", _p$2);
        const _p$3 = "follow-up-9";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_27378, "command_id", _p$3);
        const _p$4 = "continuation-9";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_27378, "continuation_id", _p$4);
        const _p$5 = "🌙";
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_p$5, "repeat", [9000]);
        let _tmp$5;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$5 = _ok._0;
        } else {
          return _bind$5;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_27378, "content", _tmp$5);
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "teach", [_tmp$4, object_27378]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_empty_journal.val, [_cont_param]);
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
            const _bind$9 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS933(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS8948State__0(_cont_param$2, bindings, _cont_param));
            let _bind$10;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _bind$10 = _ok._0;
            } else {
              const _err$2 = _bind$9;
              _err = _err$2._0;
              break _L;
            }
            if (_bind$10 === undefined) {
              return;
            } else {
              const _Some = _bind$10;
              const _payload = _Some;
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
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
          return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS933(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS8948State__0(_payload, bindings, _cont_param));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS934(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS8898State__0(_cont_param$2, _cont_param));
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$4;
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
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS8898State__0(_payload, _cont_param);
        continue;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS935(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_h = _State_0._3;
      const v_runtime_text = _State_0._2;
      const bindings = _State_0._1;
      const _p$2 = "×";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "click", [_p$2]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "review", []);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_runtime_text, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "root")]);
      let _tmp$4;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$4 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$5 = _tmp$4;
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$3 = "memory\\/new.md";
      const _p$4 = "";
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "match", [_tmp$5, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_p$3, _p$4])]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _p$5 = "Retry book save";
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "click", [_p$5]);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(2)), "body");
      const _p$6 = "persist";
      const _tmp$9 = { _0: "action", _1: _p$6 };
      const _p$7 = "failed";
      const _tmp$10 = { _0: "id", _1: _p$7 };
      const _p$8 = "book-A";
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "deepEqual", [_tmp$8, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$9, _tmp$10, { _0: "workspace_id", _1: _p$8 }], 3))]);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._7;
      const _cont = _State_1._6;
      const v_h = _State_1._5;
      const v_runtime_text = _State_1._4;
      const v_settle_learning = _State_1._3;
      const v_accepted = _State_1._2;
      const bindings = _State_1._1;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_runtime_text, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "root")]);
      let v_text;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        v_text = _ok._0;
      } else {
        return _bind$3;
      }
      const _p$2 = "Saved to book";
      const _p$3 = "Desk only";
      const _p$4 = "Book save incomplete";
      const _p$5 = "Retry book save";
      const _p$6 = "Save to book";
      const _p$7 = "Accept learning";
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$2, _p$3, _p$4, _p$5, _p$6, _p$7]));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind$5) {
          const item_28890 = _bind$6[_];
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
          const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_text, "includes", [item_28890]);
          let _tmp$5;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$5 = _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "ok", [_tmp$5, item_28890]);
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _ok._0;
          } else {
            return _bind$8;
          }
          _tmp$3 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$8 = "must-not-show.md";
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_text, "includes", [_p$8]);
      let _tmp$5;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$5 = _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "equal", [_tmp$5, false]);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$9 = "form";
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$9]);
      let _tmp$7;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$7 = _ok._0;
      } else {
        return _bind$9;
      }
      const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "equal", [_tmp$7, _M0FP36vectie14moondesk_2dweb6bridge7missing]);
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _ok._0;
      } else {
        return _bind$10;
      }
      const _p$10 = "Accept learning";
      const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "click", [_p$10]);
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _ok._0;
      } else {
        return _bind$11;
      }
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "body");
      const _p$11 = "accept";
      const _tmp$10 = { _0: "action", _1: _p$11 };
      const _p$12 = "pending";
      const _tmp$11 = { _0: "id", _1: _p$12 };
      const _p$13 = "book-A";
      const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "deepEqual", [_tmp$9, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, _tmp$11, { _0: "workspace_id", _1: _p$13 }], 3))]);
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        _ok._0;
      } else {
        return _bind$12;
      }
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(1));
      const object_29321 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_29321, v_accepted.val]);
      const _p$14 = "book-A";
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_29321, "workspace_id", _p$14);
      const _p$15 = "pending";
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_29321, "id", _p$15);
      const _p$16 = "persisted";
      const _tmp$13 = { _0: "status", _1: _p$16 };
      const _p$17 = "memory/new.md";
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_29321, "book_learning", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, { _0: "path", _1: _p$17 }], 2)));
      const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$12, "succeed", [object_29321]);
      if (_bind$13.$tag === 1) {
        const _ok = _bind$13;
        _ok._0;
      } else {
        return _bind$13;
      }
      const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_settle_learning.val, []);
      let _tmp$14;
      if (_bind$14.$tag === 1) {
        const _ok = _bind$14;
        _tmp$14 = _ok._0;
      } else {
        return _bind$14;
      }
      const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$14, (_cont_param) => {
        let _err;
        _L: {
          const _bind$16 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS935(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS9408State__0(_cont_param, bindings, v_runtime_text, v_h));
          let _bind$17;
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _bind$17 = _ok._0;
          } else {
            const _err$2 = _bind$16;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$17 === undefined) {
            return;
          } else {
            const _Some = _bind$17;
            const _payload = _Some;
            _cont(_payload);
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$15;
      if (_bind$15.$tag === 1) {
        const _ok = _bind$15;
        _tmp$15 = _ok._0;
      } else {
        return _bind$15;
      }
      const _tmp$16 = _tmp$15;
      if (_tmp$16.$tag === 1) {
        const _Some = _tmp$16;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS9408State__0(_payload, bindings, v_runtime_text, v_h);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS936(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_h = _State_0._1;
      const _cont_param = _State_0._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "close", []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      if (_cont_param.$tag === 1) {
      } else {
        const _Err = _cont_param;
        const _cause = _Err._0;
        _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._6;
      const _cont = _State_1._5;
      const v_runtime_text = _State_1._4;
      const v_settle_learning = _State_1._3;
      const v_accepted = _State_1._2;
      const bindings = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "review", []);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(0));
        const _p$2 = "book-A";
        const _tmp$4 = { _0: "workspace_id", _1: _p$2 };
        const object_28315 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_28315, v_accepted.val]);
        const _p$3 = "book-A";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_28315, "workspace_id", _p$3);
        const _p$4 = "persisted";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_28315, "id", _p$4);
        const _p$5 = "persisted";
        const _tmp$5 = { _0: "status", _1: _p$5 };
        const _p$6 = "memory/saved.md";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_28315, "book_learning", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, { _0: "path", _1: _p$6 }], 2)));
        const object_28444 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_28444, v_accepted.val]);
        const _p$7 = "book-A";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_28444, "workspace_id", _p$7);
        const _p$8 = "unsupported";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_28444, "id", _p$8);
        const _p$9 = "unsupported";
        const _tmp$6 = { _0: "status", _1: _p$9 };
        const _p$10 = "must-not-show.md";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_28444, "book_learning", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, { _0: "path", _1: _p$10 }], 2)));
        const object_28578 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_28578, v_accepted.val]);
        const _p$11 = "book-A";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_28578, "workspace_id", _p$11);
        const _p$12 = "failed";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_28578, "id", _p$12);
        const _p$13 = "failed";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_28578, "book_learning", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: _p$13 }], 1)));
        const object_28676 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_28676, v_accepted.val]);
        const _p$14 = "book-A";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_28676, "workspace_id", _p$14);
        const _p$15 = "legacy";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_28676, "id", _p$15);
        const object_28737 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_28737, v_accepted.val]);
        const _p$16 = "book-A";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_28737, "workspace_id", _p$16);
        const _p$17 = "pending";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_28737, "id", _p$17);
        const _p$18 = "proposed";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_28737, "status", _p$18);
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "succeed", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, { _0: "proposals", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([object_28315, object_28444, object_28578, object_28676, object_28737]) }], 2))]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_settle_learning.val, []);
        let _tmp$7;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$7 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$7, (_cont_param$2) => {
          let _err;
          _L: {
            const _bind$8 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS935(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS9408State__1(_cont_param$2, bindings, v_accepted, v_settle_learning, v_runtime_text, _cont_param, _cont$2, _err_cont$2));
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
        let _tmp$8;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$8 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$9 = _tmp$8;
        if (_tmp$9.$tag === 1) {
          const _Some = _tmp$9;
          const _payload = _Some._0;
          return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS935(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS9408State__1(_payload, bindings, v_accepted, v_settle_learning, v_runtime_text, _cont_param, _cont$2, _err_cont$2));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS936(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS9358State__0(_cont_param$2, _cont_param));
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$4;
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
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS9358State__0(_payload, _cont_param);
        continue;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS937(_state) {
  const _State_0 = _state;
  const v_h = _State_0._3;
  const v_runtime_text = _State_0._2;
  const bindings = _State_0._1;
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_runtime_text, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h.val, "root")]);
  let _tmp$3;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$3 = _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$4 = _tmp$3;
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
  const _p$2 = "Saved to book";
  const _p$3 = "";
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "match", [_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$2, _p$3])]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_runtime_text, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h.val, "root")]);
  let _tmp$7;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$7 = _ok._0;
  } else {
    return _bind$5;
  }
  const _tmp$8 = _tmp$7;
  const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
  const _p$4 = "memory\\/durable.md";
  const _p$5 = "";
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "match", [_tmp$8, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$9, [_p$4, _p$5])]);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_runtime_text, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h.val, "root")]);
  let _tmp$11;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _tmp$11 = _ok._0;
  } else {
    return _bind$7;
  }
  const _tmp$12 = _tmp$11;
  const _p$6 = "Unsaved before full page reload";
  const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$12, "includes", [_p$6]);
  let _tmp$13;
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _tmp$13 = _ok._0;
  } else {
    return _bind$8;
  }
  const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "equal", [_tmp$13, false]);
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _ok._0;
  } else {
    return _bind$9;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS938(_state) {
  const _State_0 = _state;
  const v_h = _State_0._2;
  const bindings = _State_0._1;
  const _tmp$2 = v_h.val;
  const _p$2 = "Unsaved before full page reload";
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "edit", [_p$2]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h.val, "storageWrites"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS939(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_h = _State_0._1;
        const _cont_param = _State_0._0;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h.val, "close", []);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        if (_cont_param.$tag === 1) {
        } else {
          const _Err = _cont_param;
          const _cause = _Err._0;
          _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._7;
        const _cont = _State_1._6;
        const v_h$2 = _State_1._5;
        const v_runtime_text = _State_1._4;
        const v_settle_learning = _State_1._3;
        const v_accepted = _State_1._2;
        const bindings = _State_1._1;
        const _cont_param$2 = _State_1._0;
        v_h$2.val = _cont_param$2;
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
          const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h$2.val, "review", []);
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _ok._0;
          } else {
            return _bind$5;
          }
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
          const _tmp$4 = v_h$2.val;
          const _p$2 = "form";
          const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "find", [_p$2]);
          let _tmp$5;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$5 = _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$5, _M0FP36vectie14moondesk_2dweb6bridge7missing]);
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2.val, "requests"), "length"), 1]);
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _ok._0;
          } else {
            return _bind$8;
          }
          const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2.val, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(0));
          const _p$3 = "book-A";
          const _tmp$7 = { _0: "workspace_id", _1: _p$3 };
          const object_30224 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_30224, v_accepted.val]);
          const _p$4 = "book-A";
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_30224, "workspace_id", _p$4);
          const _p$5 = "persisted";
          const _tmp$8 = { _0: "status", _1: _p$5 };
          const _p$6 = "memory/durable.md";
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_30224, "book_learning", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, { _0: "path", _1: _p$6 }], 2)));
          const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "succeed", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, { _0: "proposals", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([object_30224]) }], 2))]);
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _ok._0;
          } else {
            return _bind$9;
          }
          const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_settle_learning.val, []);
          let _tmp$9;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$9 = _ok._0;
          } else {
            return _bind$10;
          }
          const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$9, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$12 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS937(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS10218State__0(_cont_param$3, bindings, v_runtime_text, v_h$2));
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
                _cont$2(_payload);
                return;
              }
            }
            _err_cont$2(_err);
          }, _err_cont$2);
          let _tmp$10;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _tmp$10 = _ok._0;
          } else {
            return _bind$11;
          }
          const _tmp$11 = _tmp$10;
          if (_tmp$11.$tag === 1) {
            const _Some = _tmp$11;
            const _payload = _Some._0;
            return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS937(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS10218State__0(_payload, bindings, v_runtime_text, v_h$2));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$5 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS939(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS9988State__0(_cont_param$3, v_h$2));
            let _tmp$3;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L$2;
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
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          return _bind$4;
        }
        if (_bind$5 === undefined) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS9988State__0(_payload, v_h$2);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._8;
        const _cont$2 = _State_2._7;
        const v_h$3 = _State_2._6;
        const v_runtime_text$2 = _State_2._5;
        const v_captured_harness = _State_2._4;
        const v_settle_learning$2 = _State_2._3;
        const v_accepted$2 = _State_2._2;
        const bindings$2 = _State_2._1;
        const _cont_param$3 = _State_2._0;
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h$3.val, "close", []);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        if (_cont_param$3.$tag === 1) {
        } else {
          const _Err = _cont_param$3;
          const _cause = _Err._0;
          _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_captured_harness.val, []);
        let _tmp$3;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$3 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$9 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS939(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS9988State__1(_cont_param$4, bindings$2, v_accepted$2, v_settle_learning$2, v_runtime_text$2, v_h$3, _cont$2, _err_cont$2));
            let _tmp$4;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _tmp$4 = _ok._0;
            } else {
              const _err$2 = _bind$9;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$5 = _tmp$4;
            if (_tmp$5.$tag === 1) {
              const _Some = _tmp$5;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$4;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$4 = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$5 = _tmp$4;
        if (_tmp$5.$tag === 1) {
          const _Some = _tmp$5;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS9988State__1(_payload, bindings$2, v_accepted$2, v_settle_learning$2, v_runtime_text$2, v_h$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._8;
        const _cont$3 = _State_3._7;
        const v_runtime_text$3 = _State_3._6;
        const v_empty_journal = _State_3._5;
        const v_captured_harness$2 = _State_3._4;
        const v_settle_learning$3 = _State_3._3;
        const v_accepted$3 = _State_3._2;
        const bindings$3 = _State_3._1;
        const _cont_param$4 = _State_3._0;
        const v_h$4 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_cont_param$4);
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$4, _err_cont$4) => {
          const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h$4.val, "teach", []);
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _ok._0;
          } else {
            return _bind$10;
          }
          const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_empty_journal.val, [v_h$4.val]);
          let _tmp$6;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _tmp$6 = _ok._0;
          } else {
            return _bind$11;
          }
          const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$6, (_cont_param$5) => {
            let _err;
            _L$2: {
              const _bind$13 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS938(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS10038State__0(_cont_param$5, bindings$3, v_h$4));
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
                _cont$4(_payload);
                return;
              }
            }
            _err_cont$4(_err);
          }, _err_cont$4);
          let _tmp$7;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _tmp$7 = _ok._0;
          } else {
            return _bind$12;
          }
          const _tmp$8 = _tmp$7;
          if (_tmp$8.$tag === 1) {
            const _Some = _tmp$8;
            const _payload = _Some._0;
            return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS938(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS10038State__0(_payload, bindings$3, v_h$4));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$10 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS939(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS9988State__2(_cont_param$5, bindings$3, v_accepted$3, v_settle_learning$3, v_captured_harness$2, v_runtime_text$3, v_h$4, _cont$3, _err_cont$3));
            let _tmp$6;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _tmp$6 = _ok._0;
            } else {
              const _err$2 = _bind$10;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$7 = _tmp$6;
            if (_tmp$7.$tag === 1) {
              const _Some = _tmp$7;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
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
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS9988State__2(_payload, bindings$3, v_accepted$3, v_settle_learning$3, v_captured_harness$2, v_runtime_text$3, v_h$4, _cont$3, _err_cont$3);
          continue _L;
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS940(_state) {
  const _State_0 = _state;
  const v_h = _State_0._5;
  const v_shown = _State_0._4;
  const v_runtime_text = _State_0._3;
  const v_all_nodes = _State_0._2;
  const bindings = _State_0._1;
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_runtime_text, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "root")]);
  let v_copy;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    v_copy = _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$2 = "Optional next step:";
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_copy, "includes", [_p$2]);
  let _tmp$3;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$3 = _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "equal", [_tmp$3, v_shown]);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_shown)) {
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$3 = "close Learning Review, then choose Exit inspection";
    const _p$4 = "";
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "match", [v_copy, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$3, _p$4])]);
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _ok._0;
    } else {
      return _bind$6;
    }
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$5 = "Keep this same Book selected \\(book-A · \\/books\\/A\\)";
    const _p$6 = "";
    const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "match", [v_copy, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$7, [_p$5, _p$6])]);
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _ok._0;
    } else {
      return _bind$7;
    }
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$7 = "Publish → Experienced Book package";
    const _p$8 = "";
    const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "match", [v_copy, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$9, [_p$7, _p$8])]);
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      _ok._0;
    } else {
      return _bind$8;
    }
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$9 = "Nothing is packaged or transferred to Town automatically";
    const _p$10 = "";
    const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "match", [v_copy, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$11, [_p$9, _p$10])]);
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      _ok._0;
    } else {
      return _bind$9;
    }
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_all_nodes.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "root")]);
    let _tmp$13;
    if (_bind$10.$tag === 1) {
      const _ok = _bind$10;
      _tmp$13 = _ok._0;
    } else {
      return _bind$10;
    }
    const _tmp$14 = _tmp$13;
    const _p$11 = (v_node) => {
      const _p$12 = "button";
      const _p$13 = "a";
      const _p$14 = "form";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$12, _p$13, _p$14]), "includes", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "tagName")]), () => {
        const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$15 = "Publish|package|Town";
        const _p$16 = "";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$15, [_p$15, _p$16]), "test", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "textContent")]);
      });
    };
    const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$14, "some", [_p$11]);
    let _tmp$15;
    if (_bind$11.$tag === 1) {
      const _ok = _bind$11;
      _tmp$15 = _ok._0;
    } else {
      return _bind$11;
    }
    const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$12, "equal", [_tmp$15, false]);
    if (_bind$12.$tag === 1) {
      const _ok = _bind$12;
      _ok._0;
    } else {
      return _bind$12;
    }
    const _p$12 = "×";
    const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "click", [_p$12]);
    if (_bind$13.$tag === 1) {
      const _ok = _bind$13;
      _ok._0;
    } else {
      return _bind$13;
    }
    const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), "length"), 1]);
    if (_bind$14.$tag === 1) {
      const _ok = _bind$14;
      _ok._0;
    } else {
      return _bind$14;
    }
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$13 = "aside";
    const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$13]);
    let _tmp$17;
    if (_bind$15.$tag === 1) {
      const _ok = _bind$15;
      _tmp$17 = _ok._0;
    } else {
      return _bind$15;
    }
    const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$16, "equal", [_tmp$17, _M0FP36vectie14moondesk_2dweb6bridge7missing]);
    if (_bind$16.$tag === 1) {
      const _ok = _bind$16;
      _ok._0;
    } else {
      return _bind$16;
    }
  }
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), "length"), 1]);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "storageWrites"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _ok._0;
  } else {
    return _bind$7;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS941(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._9;
        const _bind$3 = _$42$for_1._8;
        const _bind$4 = _$42$for_1._7;
        const v_runtime_text = _$42$for_1._6;
        const v_captured_harness = _$42$for_1._5;
        const v_all_nodes = _$42$for_1._4;
        const v_settle_learning = _$42$for_1._3;
        const v_accepted = _$42$for_1._2;
        const bindings = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$4) {
          const item_30716 = _bind$3[_];
          const v_status = _M0FP36vectie14moondesk_2dweb6bridge3get(item_30716, "0");
          const v_persistence = _M0FP36vectie14moondesk_2dweb6bridge3get(item_30716, "1");
          const v_shown = _M0FP36vectie14moondesk_2dweb6bridge3get(item_30716, "2");
          const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_captured_harness.val, []);
          let _tmp$3;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$3 = _ok._0;
          } else {
            return _bind$5;
          }
          const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$7 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS941(_cont, new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS10968State__3(_cont_param, bindings, v_accepted, v_settle_learning, v_all_nodes, v_captured_harness, v_runtime_text, v_status, v_persistence, v_shown, _, _bind$4, _bind$3, _cont, _err_cont));
              let _tmp$4;
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _tmp$4 = _ok._0;
              } else {
                const _err$2 = _bind$7;
                _err = _err$2._0;
                break _L$2;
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
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS10968State__3(_payload, bindings, v_accepted, v_settle_learning, v_all_nodes, v_captured_harness, v_runtime_text, v_status, v_persistence, v_shown, _, _bind$4, _bind$3, _cont, _err_cont);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS10968State__0(undefined);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._11;
        const _bind$5 = _State_2._10;
        const _bind$6 = _State_2._9;
        const _$2 = _State_2._8;
        const v_h = _State_2._7;
        const v_runtime_text$2 = _State_2._6;
        const v_captured_harness$2 = _State_2._5;
        const v_all_nodes$2 = _State_2._4;
        const v_settle_learning$2 = _State_2._3;
        const v_accepted$2 = _State_2._2;
        const bindings$2 = _State_2._1;
        const _cont_param = _State_2._0;
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "close", []);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        if (_cont_param.$tag === 1) {
        } else {
          const _Err = _cont_param;
          const _cause = _Err._0;
          _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS10969_2afor__1(_$2 + 1 | 0, bindings$2, v_accepted$2, v_settle_learning$2, v_all_nodes$2, v_captured_harness$2, v_runtime_text$2, _bind$6, _bind$5, _err_cont$2);
        continue _L;
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._14;
        const _cont$2 = _State_3._13;
        const _bind$8 = _State_3._12;
        const _bind$9 = _State_3._11;
        const _$3 = _State_3._10;
        const v_shown = _State_3._9;
        const v_persistence = _State_3._8;
        const v_status = _State_3._7;
        const v_runtime_text$3 = _State_3._6;
        const v_captured_harness$3 = _State_3._5;
        const v_all_nodes$3 = _State_3._4;
        const v_settle_learning$3 = _State_3._3;
        const v_accepted$3 = _State_3._2;
        const bindings$3 = _State_3._1;
        const _cont_param$2 = _State_3._0;
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$3, _err_cont$4) => {
          const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$2, "review", []);
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _ok._0;
          } else {
            return _bind$11;
          }
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$2, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(0));
          const _p$2 = "book-A";
          const _tmp$4 = { _0: "workspace_id", _1: _p$2 };
          const object_31111 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_31111, v_accepted$3.val]);
          const _p$3 = "book-A";
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_31111, "workspace_id", _p$3);
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_31111, "status", v_status);
          let _tmp$5;
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_persistence)) {
            const _tmp$6 = { _0: "status", _1: v_persistence };
            const _p$4 = "memory/saved.md";
            _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, { _0: "path", _1: _p$4 }], 2));
          } else {
            _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge7missing;
          }
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_31111, "book_learning", _tmp$5);
          const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "succeed", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, { _0: "proposals", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([object_31111]) }], 2))]);
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _ok._0;
          } else {
            return _bind$12;
          }
          const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_settle_learning$3.val, []);
          let _tmp$6;
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _tmp$6 = _ok._0;
          } else {
            return _bind$13;
          }
          const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$6, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$15 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS940(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS11028State__0(_cont_param$3, bindings$3, v_all_nodes$3, v_runtime_text$3, v_shown, _cont_param$2));
              let _bind$16;
              if (_bind$15.$tag === 1) {
                const _ok = _bind$15;
                _bind$16 = _ok._0;
              } else {
                const _err$2 = _bind$15;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$16 === undefined) {
                return;
              } else {
                const _Some = _bind$16;
                const _payload = _Some;
                _cont$3(_payload);
                return;
              }
            }
            _err_cont$4(_err);
          }, _err_cont$4);
          let _tmp$7;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _tmp$7 = _ok._0;
          } else {
            return _bind$14;
          }
          const _tmp$8 = _tmp$7;
          if (_tmp$8.$tag === 1) {
            const _Some = _tmp$8;
            const _payload = _Some._0;
            return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS940(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS11028State__0(_payload, bindings$3, v_all_nodes$3, v_runtime_text$3, v_shown, _cont_param$2));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$11 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS941(_cont, new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS10968State__2(_cont_param$3, bindings$3, v_accepted$3, v_settle_learning$3, v_all_nodes$3, v_captured_harness$3, v_runtime_text$3, _cont_param$2, _$3, _bind$9, _bind$8, _err_cont$3));
            let _tmp$3;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$11;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$4 = _tmp$3;
            if (_tmp$4.$tag === 1) {
              const _Some = _tmp$4;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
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
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS10968State__2(_payload, bindings$3, v_accepted$3, v_settle_learning$3, v_all_nodes$3, v_captured_harness$3, v_runtime_text$3, _cont_param$2, _$3, _bind$9, _bind$8, _err_cont$3);
          continue _L;
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS942(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_h = _State_0._2;
        const bindings = _State_0._1;
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$2 = "textarea";
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$2]);
        let _tmp$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$4, "value");
        const _p$3 = "Retain this after uncertain save";
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$5, _p$3]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$4 = "select";
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$4]);
        let _tmp$7;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$7 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$7, "value");
        const _p$5 = "preference";
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "equal", [_tmp$8, _p$5]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$6 = "button";
        const _p$7 = "Save for review";
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$6, _p$7]);
        let _tmp$10;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$10 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$10, "disabled"), false]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), "length"), 4]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _p$8 = "form";
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$8]);
        let _tmp$11;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$11 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$12 = _tmp$11;
        const _p$9 = "submit";
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$12, "fire", [_p$9]);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), "length"), 5]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(4)), "body"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "body")]);
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._6;
        const _cont = _State_1._5;
        const v_h$2 = _State_1._4;
        const v_runtime_text = _State_1._3;
        const v_empty_journal = _State_1._2;
        const bindings$2 = _State_1._1;
        const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_runtime_text, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "root")]);
        let _tmp$14;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$14 = _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$15 = _tmp$14;
        const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$10 = "Save is still unconfirmed";
        const _p$11 = "";
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$13, "match", [_tmp$15, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$16, [_p$10, _p$11])]);
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _p$12 = "button";
        const _p$13 = "Save for review";
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h$2, "find", [_p$12, _p$13]);
        let _tmp$18;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$18 = _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$17, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$18, "disabled"), true]);
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _ok._0;
        } else {
          return _bind$17;
        }
        const _p$14 = "form";
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h$2, "find", [_p$14]);
        let _tmp$19;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$19 = _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$20 = _tmp$19;
        const _p$15 = "submit";
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$20, "fire", [_p$15]);
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "requests"), "length"), 3]);
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _ok._0;
        } else {
          return _bind$20;
        }
        const _p$16 = "Reload";
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h$2, "click", [_p$16]);
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_empty_journal.val, [v_h$2, 3]);
        let _tmp$21;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$21 = _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$21, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$24 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS942(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS11808State__0(_cont_param, bindings$2, v_h$2));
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
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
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
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS11808State__0(_payload, bindings$2, v_h$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._7;
        const _cont$2 = _State_2._6;
        const v_h$3 = _State_2._5;
        const v_runtime_text$2 = _State_2._4;
        const v_empty_journal$2 = _State_2._3;
        const v_settle_learning = _State_2._2;
        const bindings$3 = _State_2._1;
        const _p$17 = "Reload";
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h$3, "click", [_p$17]);
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(2)), "fail", []);
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _ok._0;
        } else {
          return _bind$25;
        }
        const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_settle_learning.val, []);
        let _tmp$24;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _tmp$24 = _ok._0;
        } else {
          return _bind$26;
        }
        const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$24, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$28 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS942(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS11808State__1(_cont_param, bindings$3, v_empty_journal$2, v_runtime_text$2, v_h$3, _cont$2, _err_cont$2));
            let _bind$29;
            if (_bind$28.$tag === 1) {
              const _ok = _bind$28;
              _bind$29 = _ok._0;
            } else {
              const _err$2 = _bind$28;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$29 === undefined) {
              return;
            } else {
              const _Some = _bind$29;
              const _payload = _Some;
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$25;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _tmp$25 = _ok._0;
        } else {
          return _bind$27;
        }
        const _tmp$26 = _tmp$25;
        if (_tmp$26.$tag === 1) {
          const _Some = _tmp$26;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS11808State__1(_payload, bindings$3, v_empty_journal$2, v_runtime_text$2, v_h$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._7;
        const _cont$3 = _State_3._6;
        const v_h$4 = _State_3._5;
        const v_runtime_text$3 = _State_3._4;
        const v_empty_journal$3 = _State_3._3;
        const v_settle_learning$2 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _p$18 = "Retain this after uncertain save";
        const _p$19 = "preference";
        const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h$4, "edit", [_p$18, _p$19]);
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _ok._0;
        } else {
          return _bind$28;
        }
        const _p$20 = "form";
        const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h$4, "find", [_p$20]);
        let _tmp$27;
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _tmp$27 = _ok._0;
        } else {
          return _bind$29;
        }
        const _tmp$28 = _tmp$27;
        const _p$21 = "submit";
        const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$28, "fire", [_p$21]);
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _ok._0;
        } else {
          return _bind$30;
        }
        const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$4, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "fail", []);
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _ok._0;
        } else {
          return _bind$31;
        }
        const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_settle_learning$2.val, []);
        let _tmp$29;
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _tmp$29 = _ok._0;
        } else {
          return _bind$32;
        }
        const _bind$33 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$29, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$34 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS942(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS11808State__2(_cont_param, bindings$4, v_settle_learning$2, v_empty_journal$3, v_runtime_text$3, v_h$4, _cont$3, _err_cont$3));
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
              _cont$3(_payload);
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$30;
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          _tmp$30 = _ok._0;
        } else {
          return _bind$33;
        }
        const _tmp$31 = _tmp$30;
        if (_tmp$31.$tag === 1) {
          const _Some = _tmp$31;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS11808State__2(_payload, bindings$4, v_settle_learning$2, v_empty_journal$3, v_runtime_text$3, v_h$4, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS943(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_h = _State_0._1;
      const _cont_param = _State_0._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "close", []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      if (_cont_param.$tag === 1) {
      } else {
        const _Err = _cont_param;
        const _cause = _Err._0;
        _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._6;
      const _cont = _State_1._5;
      const v_runtime_text = _State_1._4;
      const v_empty_journal = _State_1._3;
      const v_settle_learning = _State_1._2;
      const bindings = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "teach", []);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_empty_journal.val, [_cont_param]);
        let _tmp$3;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$3 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param$2) => {
          let _err;
          _L: {
            const _bind$7 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS942(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS11808State__3(_cont_param$2, bindings, v_settle_learning, v_empty_journal, v_runtime_text, _cont_param, _cont$2, _err_cont$2));
            let _bind$8;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _bind$8 = _ok._0;
            } else {
              const _err$2 = _bind$7;
              _err = _err$2._0;
              break _L;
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
          return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS942(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS11808State__3(_payload, bindings, v_settle_learning, v_empty_journal, v_runtime_text, _cont_param, _cont$2, _err_cont$2));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS943(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS11758State__0(_cont_param$2, _cont_param));
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$4;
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
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS11758State__0(_payload, _cont_param);
        continue;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS944(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_h = _State_0._3;
      const v_runtime_text = _State_0._2;
      const bindings = _State_0._1;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$2 = "form";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$2]);
      let _tmp$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$4 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge7missing]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "capturedForTest", []);
      let _tmp$6;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$6 = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$6, "open"), false]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "review", []);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$3 = "form";
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$3]);
      let _tmp$8;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$8 = _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "equal", [_tmp$8, _M0FP36vectie14moondesk_2dweb6bridge7missing]);
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_runtime_text, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "root")]);
      let _tmp$10;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$10 = _ok._0;
      } else {
        return _bind$10;
      }
      const _tmp$11 = _tmp$10;
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$4 = "Saved after Close";
      const _p$5 = "";
      const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "match", [_tmp$11, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$12, [_p$4, _p$5])]);
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _ok._0;
      } else {
        return _bind$11;
      }
      const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), "length"), 2]);
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        _ok._0;
      } else {
        return _bind$12;
      }
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._6;
      const _cont = _State_1._5;
      const v_h = _State_1._4;
      const v_runtime_text = _State_1._3;
      const v_settle_learning = _State_1._2;
      const bindings = _State_1._1;
      const _p$2 = "Saved after Close";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "edit", [_p$2]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _p$3 = "form";
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$3]);
      let _tmp$3;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$3 = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$4 = _tmp$3;
      const _p$4 = "submit";
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "fire", [_p$4]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$5 = "button";
      const _p$6 = "Cancel";
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$5, _p$6]);
      let _tmp$6;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$6 = _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$6, "disabled"), true]);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _p$7 = "×";
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "click", [_p$7]);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(1));
      const object_33624 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_33624, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "body")]);
      const _p$8 = "saved-after-close";
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_33624, "id", _p$8);
      const _p$9 = "proposed";
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_33624, "status", _p$9);
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "succeed", [object_33624]);
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _ok._0;
      } else {
        return _bind$9;
      }
      const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_settle_learning.val, []);
      let _tmp$8;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$8 = _ok._0;
      } else {
        return _bind$10;
      }
      const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$8, (_cont_param) => {
        let _err;
        _L: {
          const _bind$12 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS944(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS12738State__0(_cont_param, bindings, v_runtime_text, v_h));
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
            _cont(_payload);
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$9;
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _tmp$9 = _ok._0;
      } else {
        return _bind$11;
      }
      const _tmp$10 = _tmp$9;
      if (_tmp$10.$tag === 1) {
        const _Some = _tmp$10;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS12738State__0(_payload, bindings, v_runtime_text, v_h);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS945(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_h = _State_0._1;
      const _cont_param = _State_0._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "close", []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      if (_cont_param.$tag === 1) {
      } else {
        const _Err = _cont_param;
        const _cause = _Err._0;
        _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._6;
      const _cont = _State_1._5;
      const v_runtime_text = _State_1._4;
      const v_empty_journal = _State_1._3;
      const v_settle_learning = _State_1._2;
      const bindings = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "teach", []);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_empty_journal.val, [_cont_param]);
        let _tmp$3;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$3 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param$2) => {
          let _err;
          _L: {
            const _bind$7 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS944(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS12738State__1(_cont_param$2, bindings, v_settle_learning, v_runtime_text, _cont_param, _cont$2, _err_cont$2));
            let _bind$8;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _bind$8 = _ok._0;
            } else {
              const _err$2 = _bind$7;
              _err = _err$2._0;
              break _L;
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
          return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS944(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS12738State__1(_payload, bindings, v_settle_learning, v_runtime_text, _cont_param, _cont$2, _err_cont$2));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS945(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS12688State__0(_cont_param$2, _cont_param));
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$4;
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
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS12688State__0(_payload, _cont_param);
        continue;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS946(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_h = _State_0._3;
        const v_runtime_text = _State_0._2;
        const bindings = _State_0._1;
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$2 = "textarea";
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$2]);
        let _tmp$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$4, "value");
        const _p$3 = "Keep unconfirmed detail";
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$5, _p$3]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_runtime_text, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "root")]);
        let _tmp$7;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$7 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$8 = _tmp$7;
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$4 = "Save could not be confirmed";
        const _p$5 = "";
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "match", [_tmp$8, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$9, [_p$4, _p$5])]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "capturedForTest", []);
        let _tmp$11;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$11 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$11, "save_uncertain"), true]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "capturedForTest", []);
        let _tmp$13;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$13 = _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$12, "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$13, "learning_proposals"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._7;
        const _cont = _State_1._6;
        const v_h$2 = _State_1._5;
        const v_runtime_text$2 = _State_1._4;
        const v_settle_learning = _State_1._3;
        const v_accepted = _State_1._2;
        const bindings$2 = _State_1._1;
        const _p$6 = "Keep unconfirmed detail";
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h$2, "edit", [_p$6]);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _p$7 = "form";
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h$2, "find", [_p$7]);
        let _tmp$14;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$14 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$15 = _tmp$14;
        const _p$8 = "submit";
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$15, "fire", [_p$8]);
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(2));
        const object_34607 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_34607, v_accepted.val]);
        const _p$9 = "wrong-book";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_34607, "workspace_id", _p$9);
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$16, "succeed", [object_34607]);
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_settle_learning.val, []);
        let _tmp$17;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$17 = _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$17, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$17 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS946(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS13358State__0(_cont_param, bindings$2, v_runtime_text$2, v_h$2));
            let _bind$18;
            if (_bind$17.$tag === 1) {
              const _ok = _bind$17;
              _bind$18 = _ok._0;
            } else {
              const _err$2 = _bind$17;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$18 === undefined) {
              return;
            } else {
              const _Some = _bind$18;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$18;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$18 = _ok._0;
        } else {
          return _bind$16;
        }
        const _tmp$19 = _tmp$18;
        if (_tmp$19.$tag === 1) {
          const _Some = _tmp$19;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS13358State__0(_payload, bindings$2, v_runtime_text$2, v_h$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._8;
        const _cont$2 = _State_2._7;
        const v_h$3 = _State_2._6;
        const v_runtime_text$3 = _State_2._5;
        const v_empty_journal = _State_2._4;
        const v_settle_learning$2 = _State_2._3;
        const v_accepted$2 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h$3, "capturedForTest", []);
        let _tmp$21;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$21 = _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$20, "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$21, "learning_proposals"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_runtime_text$3, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "root")]);
        let _tmp$23;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$23 = _ok._0;
        } else {
          return _bind$19;
        }
        const _tmp$24 = _tmp$23;
        const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$10 = "could not be loaded";
        const _p$11 = "";
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$22, "match", [_tmp$24, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$25, [_p$10, _p$11])]);
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _ok._0;
        } else {
          return _bind$20;
        }
        const _p$12 = "Reload";
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h$3, "click", [_p$12]);
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_empty_journal.val, [v_h$3, 1]);
        let _tmp$26;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$26 = _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$26, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$24 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS946(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS13358State__1(_cont_param, bindings$3, v_accepted$2, v_settle_learning$2, v_runtime_text$3, v_h$3, _cont$2, _err_cont$2));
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
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$27;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$27 = _ok._0;
        } else {
          return _bind$23;
        }
        const _tmp$28 = _tmp$27;
        if (_tmp$28.$tag === 1) {
          const _Some = _tmp$28;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS13358State__1(_payload, bindings$3, v_accepted$2, v_settle_learning$2, v_runtime_text$3, v_h$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS947(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_h = _State_0._1;
      const _cont_param = _State_0._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "close", []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      if (_cont_param.$tag === 1) {
      } else {
        const _Err = _cont_param;
        const _cause = _Err._0;
        _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._7;
      const _cont = _State_1._6;
      const v_runtime_text = _State_1._5;
      const v_empty_journal = _State_1._4;
      const v_settle_learning = _State_1._3;
      const v_accepted = _State_1._2;
      const bindings = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "teach", []);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(0));
        const _p$2 = "wrong-book";
        const _tmp$4 = { _0: "workspace_id", _1: _p$2 };
        const object_34257 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_34257, v_accepted.val]);
        const _p$3 = "wrong-book";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_34257, "workspace_id", _p$3);
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "succeed", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, { _0: "proposals", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([object_34257]) }], 2))]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_settle_learning.val, []);
        let _tmp$5;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$5 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$5, (_cont_param$2) => {
          let _err;
          _L: {
            const _bind$8 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS946(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS13358State__2(_cont_param$2, bindings, v_accepted, v_settle_learning, v_empty_journal, v_runtime_text, _cont_param, _cont$2, _err_cont$2));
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
        let _tmp$6;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$6 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$7 = _tmp$6;
        if (_tmp$7.$tag === 1) {
          const _Some = _tmp$7;
          const _payload = _Some._0;
          return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS946(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS13358State__2(_payload, bindings, v_accepted, v_settle_learning, v_empty_journal, v_runtime_text, _cont_param, _cont$2, _err_cont$2));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS947(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS13308State__0(_cont_param$2, _cont_param));
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$4;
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
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS13308State__0(_payload, _cont_param);
        continue;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS948(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_h = _State_0._3;
      const v_runtime_text = _State_0._2;
      const bindings = _State_0._1;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "capturedForTest", []);
      let _tmp$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$4 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$4, "save_uncertain"), true]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "capturedForTest", []);
      let _tmp$6;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$6 = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$6, "save_inflight"), false]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$2 = "textarea";
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$2]);
      let _tmp$8;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$8 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$8, "value");
      const _p$3 = "Keep this exact proposal";
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "equal", [_tmp$9, _p$3]);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "capturedForTest", []);
      let _tmp$11;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$11 = _ok._0;
      } else {
        return _bind$9;
      }
      const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$11, "learning_proposals"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _ok._0;
      } else {
        return _bind$10;
      }
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_runtime_text, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "root")]);
      let _tmp$13;
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _tmp$13 = _ok._0;
      } else {
        return _bind$11;
      }
      const _tmp$14 = _tmp$13;
      const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$4 = "Save could not be confirmed";
      const _p$5 = "";
      const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$12, "match", [_tmp$14, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$15, [_p$4, _p$5])]);
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        _ok._0;
      } else {
        return _bind$12;
      }
      const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_runtime_text, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "root")]);
      let _tmp$17;
      if (_bind$13.$tag === 1) {
        const _ok = _bind$13;
        _tmp$17 = _ok._0;
      } else {
        return _bind$13;
      }
      const _tmp$18 = _tmp$17;
      const _p$6 = "Saved to this book’s portable learning";
      const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$18, "includes", [_p$6]);
      let _tmp$19;
      if (_bind$14.$tag === 1) {
        const _ok = _bind$14;
        _tmp$19 = _ok._0;
      } else {
        return _bind$14;
      }
      const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$16, "equal", [_tmp$19, false]);
      if (_bind$15.$tag === 1) {
        const _ok = _bind$15;
        _ok._0;
      } else {
        return _bind$15;
      }
      const _p$7 = "form";
      const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$7]);
      let _tmp$20;
      if (_bind$16.$tag === 1) {
        const _ok = _bind$16;
        _tmp$20 = _ok._0;
      } else {
        return _bind$16;
      }
      const _tmp$21 = _tmp$20;
      const _p$8 = "submit";
      const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$21, "fire", [_p$8]);
      if (_bind$17.$tag === 1) {
        const _ok = _bind$17;
        _ok._0;
      } else {
        return _bind$17;
      }
      const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), "length"), 2]);
      if (_bind$18.$tag === 1) {
        const _ok = _bind$18;
        _ok._0;
      } else {
        return _bind$18;
      }
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._7;
      const _cont = _State_1._6;
      const v_h = _State_1._5;
      const v_mismatch = _State_1._4;
      const v_runtime_text = _State_1._3;
      const v_settle_learning = _State_1._2;
      const bindings = _State_1._1;
      const _p$2 = "Keep this exact proposal";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "edit", [_p$2]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _p$3 = "form";
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$3]);
      let _tmp$3;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$3 = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$4 = _tmp$3;
      const _p$4 = "submit";
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "fire", [_p$4]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(1));
      const object_35552 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_35552, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "body")]);
      const _p$5 = "proposal-reply";
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_35552, "id", _p$5);
      const _p$6 = "proposed";
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_35552, "status", _p$6);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_35552, v_mismatch]);
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "succeed", [object_35552]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_settle_learning.val, []);
      let _tmp$6;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$6 = _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$6, (_cont_param) => {
        let _err;
        _L: {
          const _bind$9 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS948(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14178State__0(_cont_param, bindings, v_runtime_text, v_h));
          let _bind$10;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _bind$10 = _ok._0;
          } else {
            const _err$2 = _bind$9;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$10 === undefined) {
            return;
          } else {
            const _Some = _bind$10;
            const _payload = _Some;
            _cont(_payload);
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
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14178State__0(_payload, bindings, v_runtime_text, v_h);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS949(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._8;
        const _bind$3 = _$42$for_1._7;
        const _bind$4 = _$42$for_1._6;
        const v_runtime_text = _$42$for_1._5;
        const v_empty_journal = _$42$for_1._4;
        const v_captured_harness = _$42$for_1._3;
        const v_settle_learning = _$42$for_1._2;
        const bindings = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$4) {
          const item_35099 = _bind$3[_];
          const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_captured_harness.val, []);
          let _tmp$3;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$3 = _ok._0;
          } else {
            return _bind$5;
          }
          const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$7 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS949(_cont, new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14118State__3(_cont_param, bindings, v_settle_learning, v_captured_harness, v_empty_journal, v_runtime_text, item_35099, _, _bind$4, _bind$3, _cont, _err_cont));
              let _tmp$4;
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _tmp$4 = _ok._0;
              } else {
                const _err$2 = _bind$7;
                _err = _err$2._0;
                break _L$2;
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
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14118State__3(_payload, bindings, v_settle_learning, v_captured_harness, v_empty_journal, v_runtime_text, item_35099, _, _bind$4, _bind$3, _cont, _err_cont);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14118State__0(undefined);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._10;
        const _bind$5 = _State_2._9;
        const _bind$6 = _State_2._8;
        const _$2 = _State_2._7;
        const v_h = _State_2._6;
        const v_runtime_text$2 = _State_2._5;
        const v_empty_journal$2 = _State_2._4;
        const v_captured_harness$2 = _State_2._3;
        const v_settle_learning$2 = _State_2._2;
        const bindings$2 = _State_2._1;
        const _cont_param = _State_2._0;
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "close", []);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        if (_cont_param.$tag === 1) {
        } else {
          const _Err = _cont_param;
          const _cause = _Err._0;
          _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14119_2afor__1(_$2 + 1 | 0, bindings$2, v_settle_learning$2, v_captured_harness$2, v_empty_journal$2, v_runtime_text$2, _bind$6, _bind$5, _err_cont$2);
        continue _L;
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._11;
        const _cont$2 = _State_3._10;
        const _bind$8 = _State_3._9;
        const _bind$9 = _State_3._8;
        const _$3 = _State_3._7;
        const v_mismatch = _State_3._6;
        const v_runtime_text$3 = _State_3._5;
        const v_empty_journal$3 = _State_3._4;
        const v_captured_harness$3 = _State_3._3;
        const v_settle_learning$3 = _State_3._2;
        const bindings$3 = _State_3._1;
        const _cont_param$2 = _State_3._0;
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$3, _err_cont$4) => {
          const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$2, "teach", []);
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _ok._0;
          } else {
            return _bind$11;
          }
          const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_empty_journal$3.val, [_cont_param$2]);
          let _tmp$3;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _tmp$3 = _ok._0;
          } else {
            return _bind$12;
          }
          const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$14 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS948(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14178State__1(_cont_param$3, bindings$3, v_settle_learning$3, v_runtime_text$3, v_mismatch, _cont_param$2, _cont$3, _err_cont$4));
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
            _err_cont$4(_err);
          }, _err_cont$4);
          let _tmp$4;
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _tmp$4 = _ok._0;
          } else {
            return _bind$13;
          }
          const _tmp$5 = _tmp$4;
          if (_tmp$5.$tag === 1) {
            const _Some = _tmp$5;
            const _payload = _Some._0;
            return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS948(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14178State__1(_payload, bindings$3, v_settle_learning$3, v_runtime_text$3, v_mismatch, _cont_param$2, _cont$3, _err_cont$4));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$11 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS949(_cont, new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14118State__2(_cont_param$3, bindings$3, v_settle_learning$3, v_captured_harness$3, v_empty_journal$3, v_runtime_text$3, _cont_param$2, _$3, _bind$9, _bind$8, _err_cont$3));
            let _tmp$3;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$11;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$4 = _tmp$3;
            if (_tmp$4.$tag === 1) {
              const _Some = _tmp$4;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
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
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14118State__2(_payload, bindings$3, v_settle_learning$3, v_captured_harness$3, v_empty_journal$3, v_runtime_text$3, _cont_param$2, _$3, _bind$9, _bind$8, _err_cont$3);
          continue _L;
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS950(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_existing = _State_0._6;
      const v_h = _State_0._5;
      const v_mismatch = _State_0._4;
      const v_action = _State_0._3;
      const v_runtime_text = _State_0._2;
      const bindings = _State_0._1;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "capturedForTest", []);
      let _tmp$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$4 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$4, "save_uncertain");
      const _p$2 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_action)}/${_M0FP36vectie14moondesk_2dweb6bridge4text(v_mismatch)}`;
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$5, true, _p$2]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "capturedForTest", []);
      let _tmp$7;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$7 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$7, "learning_proposals");
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge4list([v_existing]);
      const _p$3 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_action)}/${_M0FP36vectie14moondesk_2dweb6bridge4text(v_mismatch)}`;
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "deepEqual", [_tmp$8, _tmp$9, _p$3]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_runtime_text, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "root")]);
      let _tmp$11;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$11 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$12 = _tmp$11;
      const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$4 = "Save could not be confirmed";
      const _p$5 = "";
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "match", [_tmp$12, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$13, [_p$4, _p$5])]);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_runtime_text, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "root")]);
      let _tmp$15;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$15 = _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$16 = _tmp$15;
      const _p$6 = "Saved to book";
      const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$16, "includes", [_p$6]);
      let _tmp$17;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$17 = _ok._0;
      } else {
        return _bind$10;
      }
      const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$14, "equal", [_tmp$17, false]);
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _ok._0;
      } else {
        return _bind$11;
      }
      const _p$7 = `captured-learning-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_action)}`;
      const _p$8 = "canonical-A-1";
      const _p$9 = "requested-lesson";
      const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "emitForTest", [_p$7, _p$8, _p$9]);
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        _ok._0;
      } else {
        return _bind$12;
      }
      const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), "length"), 2]);
      if (_bind$13.$tag === 1) {
        const _ok = _bind$13;
        _ok._0;
      } else {
        return _bind$13;
      }
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._9;
      const _cont = _State_1._8;
      const v_existing = _State_1._7;
      const v_h = _State_1._6;
      const v_mismatch = _State_1._5;
      const v_action = _State_1._4;
      const v_runtime_text = _State_1._3;
      const v_settle_learning = _State_1._2;
      const bindings = _State_1._1;
      const _p$2 = "Accept learning";
      const _tmp$3 = { _0: "accept", _1: _p$2 };
      const _p$3 = "Dismiss";
      const _tmp$4 = { _0: "reject", _1: _p$3 };
      const _p$4 = "Save to book";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "click", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, { _0: "persist", _1: _p$4 }], 3)), _M0FP36vectie14moondesk_2dweb6bridge4text(v_action))]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "body");
      const _tmp$7 = { _0: "action", _1: v_action };
      const _p$5 = "requested-lesson";
      const _tmp$8 = { _0: "id", _1: _p$5 };
      const _p$6 = "book-A";
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "deepEqual", [_tmp$6, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$8, { _0: "workspace_id", _1: _p$6 }], 3))]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      let v_expected_status;
      const _p$7 = "reject";
      const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_action, _p$7);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
        const _p$9 = "rejected";
        v_expected_status = _p$9;
      } else {
        const _p$9 = "accepted";
        v_expected_status = _p$9;
      }
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(1));
      const object_37073 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_37073, v_existing]);
      let _tmp$10;
      const _p$9 = "id";
      const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_mismatch, _p$9);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$10)) {
        const _p$11 = "another-lesson";
        _tmp$10 = _p$11;
      } else {
        const _p$11 = "requested-lesson";
        _tmp$10 = _p$11;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_37073, "id", _tmp$10);
      let _tmp$11;
      const _p$11 = "status";
      const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_mismatch, _p$11);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$12)) {
        const _p$13 = "reject";
        const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_action, _p$13);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$14)) {
          const _p$15 = "accepted";
          _tmp$11 = _p$15;
        } else {
          const _p$15 = "proposed";
          _tmp$11 = _p$15;
        }
      } else {
        _tmp$11 = v_expected_status;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_37073, "status", _tmp$11);
      const _p$13 = "persisted";
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_37073, "book_learning", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: _p$13 }], 1)));
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "succeed", [object_37073]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_settle_learning.val, []);
      let _tmp$12;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$12 = _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$12, (_cont_param) => {
        let _err;
        _L: {
          const _bind$8 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS950(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS15068State__0(_cont_param, bindings, v_runtime_text, v_action, v_mismatch, v_h, v_existing));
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
            _cont(_payload);
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$13;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$13 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$14 = _tmp$13;
      if (_tmp$14.$tag === 1) {
        const _Some = _tmp$14;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS15068State__0(_payload, bindings, v_runtime_text, v_action, v_mismatch, v_h, v_existing);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS951(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._8;
        const _bind$3 = _$42$for_1._7;
        const _bind$4 = _$42$for_1._6;
        const v_runtime_text = _$42$for_1._5;
        const v_captured_harness = _$42$for_1._4;
        const v_settle_learning = _$42$for_1._3;
        const v_accepted = _$42$for_1._2;
        const bindings = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$4) {
          const item_36321 = _bind$3[_];
          const _p$2 = "id";
          const _p$3 = "status";
          const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$2, _p$3]));
          const _bind$6 = _bind$5.len;
          const _bind$7 = _bind$5.buf;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14999_2afor__3(0, bindings, v_accepted, v_settle_learning, v_captured_harness, v_runtime_text, item_36321, _, _bind$4, _bind$3, _bind$6, _bind$7, _err_cont);
          continue _L;
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14998State__0(undefined);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._9;
        const _bind$5 = _State_2._8;
        const _bind$6 = _State_2._7;
        const _$2 = _State_2._6;
        const v_runtime_text$2 = _State_2._5;
        const v_captured_harness$2 = _State_2._4;
        const v_settle_learning$2 = _State_2._3;
        const v_accepted$2 = _State_2._2;
        const bindings$2 = _State_2._1;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14999_2afor__1(_$2 + 1 | 0, bindings$2, v_accepted$2, v_settle_learning$2, v_captured_harness$2, v_runtime_text$2, _bind$6, _bind$5, _err_cont$2);
        continue _L;
      }
      case 3: {
        const _$42$for_3 = _state$2;
        const _err_cont$3 = _$42$for_3._12;
        const _bind$7 = _$42$for_3._11;
        const _bind$8 = _$42$for_3._10;
        const _bind$9 = _$42$for_3._9;
        const _bind$10 = _$42$for_3._8;
        const _$3 = _$42$for_3._7;
        const v_action = _$42$for_3._6;
        const v_runtime_text$3 = _$42$for_3._5;
        const v_captured_harness$3 = _$42$for_3._4;
        const v_settle_learning$3 = _$42$for_3._3;
        const v_accepted$3 = _$42$for_3._2;
        const bindings$3 = _$42$for_3._1;
        const _$4 = _$42$for_3._0;
        if (_$4 < _bind$8) {
          const item_36381 = _bind$7[_$4];
          const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_captured_harness$3.val, []);
          let _tmp$3;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _tmp$3 = _ok._0;
          } else {
            return _bind$11;
          }
          const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$13 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS951(_cont, new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14998State__5(_cont_param, bindings$3, v_accepted$3, v_settle_learning$3, v_captured_harness$3, v_runtime_text$3, v_action, item_36381, _$3, _bind$10, _bind$9, _$4, _bind$8, _bind$7, _cont, _err_cont$3));
              let _tmp$4;
              if (_bind$13.$tag === 1) {
                const _ok = _bind$13;
                _tmp$4 = _ok._0;
              } else {
                const _err$2 = _bind$13;
                _err = _err$2._0;
                break _L$2;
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
            _err_cont$3(_err);
          }, _err_cont$3);
          let _tmp$4;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _tmp$4 = _ok._0;
          } else {
            return _bind$12;
          }
          const _tmp$5 = _tmp$4;
          if (_tmp$5.$tag === 1) {
            const _Some = _tmp$5;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14998State__5(_payload, bindings$3, v_accepted$3, v_settle_learning$3, v_captured_harness$3, v_runtime_text$3, v_action, item_36381, _$3, _bind$10, _bind$9, _$4, _bind$8, _bind$7, _cont, _err_cont$3);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14998State__2(undefined, bindings$3, v_accepted$3, v_settle_learning$3, v_captured_harness$3, v_runtime_text$3, _$3, _bind$10, _bind$9, _err_cont$3);
          continue _L;
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._14;
        const _bind$11 = _State_4._13;
        const _bind$12 = _State_4._12;
        const _$5 = _State_4._11;
        const _bind$13 = _State_4._10;
        const _bind$14 = _State_4._9;
        const _$6 = _State_4._8;
        const v_h = _State_4._7;
        const v_action$2 = _State_4._6;
        const v_runtime_text$4 = _State_4._5;
        const v_captured_harness$4 = _State_4._4;
        const v_settle_learning$4 = _State_4._3;
        const v_accepted$4 = _State_4._2;
        const bindings$4 = _State_4._1;
        const _cont_param = _State_4._0;
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "close", []);
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        if (_cont_param.$tag === 1) {
        } else {
          const _Err = _cont_param;
          const _cause = _Err._0;
          _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14999_2afor__3(_$5 + 1 | 0, bindings$4, v_accepted$4, v_settle_learning$4, v_captured_harness$4, v_runtime_text$4, v_action$2, _$6, _bind$14, _bind$13, _bind$12, _bind$11, _err_cont$4);
        continue _L;
      }
      default: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._15;
        const _cont$2 = _State_5._14;
        const _bind$16 = _State_5._13;
        const _bind$17 = _State_5._12;
        const _$7 = _State_5._11;
        const _bind$18 = _State_5._10;
        const _bind$19 = _State_5._9;
        const _$8 = _State_5._8;
        const v_mismatch = _State_5._7;
        const v_action$3 = _State_5._6;
        const v_runtime_text$5 = _State_5._5;
        const v_captured_harness$5 = _State_5._4;
        const v_settle_learning$5 = _State_5._3;
        const v_accepted$5 = _State_5._2;
        const bindings$5 = _State_5._1;
        const _cont_param$2 = _State_5._0;
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$3, _err_cont$6) => {
          const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$2, "review", []);
          if (_bind$21.$tag === 1) {
            const _ok = _bind$21;
            _ok._0;
          } else {
            return _bind$21;
          }
          const object_36520 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_36520, v_accepted$5.val]);
          const _p$2 = "book-A";
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_36520, "workspace_id", _p$2);
          const _p$3 = "requested-lesson";
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_36520, "id", _p$3);
          let _tmp$3;
          const _p$4 = "persist";
          const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_action$3, _p$4);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
            const _p$6 = "accepted";
            _tmp$3 = _p$6;
          } else {
            const _p$6 = "proposed";
            _tmp$3 = _p$6;
          }
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_36520, "status", _tmp$3);
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$2, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(0));
          const _p$6 = "book-A";
          const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "succeed", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workspace_id", _1: _p$6 }, { _0: "proposals", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([object_36520]) }], 2))]);
          if (_bind$22.$tag === 1) {
            const _ok = _bind$22;
            _ok._0;
          } else {
            return _bind$22;
          }
          const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_settle_learning$5.val, []);
          let _tmp$5;
          if (_bind$23.$tag === 1) {
            const _ok = _bind$23;
            _tmp$5 = _ok._0;
          } else {
            return _bind$23;
          }
          const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$5, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$25 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS950(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS15068State__1(_cont_param$3, bindings$5, v_settle_learning$5, v_runtime_text$5, v_action$3, v_mismatch, _cont_param$2, object_36520, _cont$3, _err_cont$6));
              let _bind$26;
              if (_bind$25.$tag === 1) {
                const _ok = _bind$25;
                _bind$26 = _ok._0;
              } else {
                const _err$2 = _bind$25;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$26 === undefined) {
                return;
              } else {
                const _Some = _bind$26;
                const _payload = _Some;
                _cont$3(_payload);
                return;
              }
            }
            _err_cont$6(_err);
          }, _err_cont$6);
          let _tmp$6;
          if (_bind$24.$tag === 1) {
            const _ok = _bind$24;
            _tmp$6 = _ok._0;
          } else {
            return _bind$24;
          }
          const _tmp$7 = _tmp$6;
          if (_tmp$7.$tag === 1) {
            const _Some = _tmp$7;
            const _payload = _Some._0;
            return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS950(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS15068State__1(_payload, bindings$5, v_settle_learning$5, v_runtime_text$5, v_action$3, v_mismatch, _cont_param$2, object_36520, _cont$3, _err_cont$6));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$21 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS951(_cont, new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14998State__4(_cont_param$3, bindings$5, v_accepted$5, v_settle_learning$5, v_captured_harness$5, v_runtime_text$5, v_action$3, _cont_param$2, _$8, _bind$19, _bind$18, _$7, _bind$17, _bind$16, _err_cont$5));
            let _tmp$3;
            if (_bind$21.$tag === 1) {
              const _ok = _bind$21;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$21;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$4 = _tmp$3;
            if (_tmp$4.$tag === 1) {
              const _Some = _tmp$4;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
        let _bind$21;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _bind$21 = _ok._0;
        } else {
          return _bind$20;
        }
        if (_bind$21 === undefined) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$21;
          const _payload = _Some;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14998State__4(_payload, bindings$5, v_accepted$5, v_settle_learning$5, v_captured_harness$5, v_runtime_text$5, v_action$3, _cont_param$2, _$8, _bind$19, _bind$18, _$7, _bind$17, _bind$16, _err_cont$5);
          continue _L;
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS952(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_h = _State_0._3;
      const v_runtime_text = _State_0._2;
      const bindings = _State_0._1;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "capturedForTest", []);
      let _tmp$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$4 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$4, "save_uncertain"), false]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$2 = "form";
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$2]);
      let _tmp$6;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$6 = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "equal", [_tmp$6, _M0FP36vectie14moondesk_2dweb6bridge7missing]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "capturedForTest", []);
      let _tmp$8;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$8 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$8, "learning_proposals"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "id");
      const _p$3 = "confirmed-lesson";
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "equal", [_tmp$9, _p$3]);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_runtime_text, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "root")]);
      let _tmp$11;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$11 = _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$12 = _tmp$11;
      const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$4 = "Waiting for your review";
      const _p$5 = "";
      const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "match", [_tmp$12, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$13, [_p$4, _p$5])]);
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _ok._0;
      } else {
        return _bind$10;
      }
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._6;
      const _cont = _State_1._5;
      const v_h = _State_1._4;
      const v_runtime_text = _State_1._3;
      const v_settle_learning = _State_1._2;
      const bindings = _State_1._1;
      const _p$2 = "Exact successful proposal";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "edit", [_p$2]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _p$3 = "form";
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "find", [_p$3]);
      let _tmp$3;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$3 = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$4 = _tmp$3;
      const _p$4 = "submit";
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "fire", [_p$4]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const v_submitted = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "body");
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(1));
      const object_38328 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_38328, v_submitted]);
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_submitted, "source"), "trim", []);
      let _tmp$6;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$6 = _ok._0;
      } else {
        return _bind$6;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_38328, "source", _tmp$6);
      const _p$5 = "confirmed-lesson";
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_38328, "id", _p$5);
      const _p$6 = "proposed";
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_38328, "status", _p$6);
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "succeed", [object_38328]);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_settle_learning.val, []);
      let _tmp$7;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$7 = _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$7, (_cont_param) => {
        let _err;
        _L: {
          const _bind$10 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS952(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS16298State__0(_cont_param, bindings, v_runtime_text, v_h));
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
            _cont(_payload);
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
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
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS16298State__0(_payload, bindings, v_runtime_text, v_h);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS953(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_h = _State_0._1;
      const _cont_param = _State_0._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "close", []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      if (_cont_param.$tag === 1) {
      } else {
        const _Err = _cont_param;
        const _cause = _Err._0;
        _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._8;
      const _cont = _State_1._7;
      const v_runtime_text = _State_1._6;
      const v_empty_journal = _State_1._5;
      const v_canonical_source = _State_1._4;
      const v_canonical_binding = _State_1._3;
      const v_settle_learning = _State_1._2;
      const bindings = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_canonical_binding.val, []);
        let _tmp$3;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$3 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$4 = _tmp$3;
        const object_38083 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_38083, v_canonical_source.val]);
        const _p$2 = "Saved answer with trailing whitespace\n\n";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_38083, "content", _p$2);
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "teach", [_tmp$4, object_38083]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_empty_journal.val, [_cont_param]);
        let _tmp$5;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$5 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$5, (_cont_param$2) => {
          let _err;
          _L: {
            const _bind$8 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS952(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS16298State__1(_cont_param$2, bindings, v_settle_learning, v_runtime_text, _cont_param, _cont$2, _err_cont$2));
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
        let _tmp$6;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$6 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$7 = _tmp$6;
        if (_tmp$7.$tag === 1) {
          const _Some = _tmp$7;
          const _payload = _Some._0;
          return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS952(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS16298State__1(_payload, bindings, v_settle_learning, v_runtime_text, _cont_param, _cont$2, _err_cont$2));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS953(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS16248State__0(_cont_param$2, _cont_param));
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$4;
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
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS16248State__0(_payload, _cont_param);
        continue;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS954(_state) {
  const _State_0 = _state;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("globalThis");
  const _p$2 = "__moondeskWorkspaceFeaturesDispatch";
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "getOwnPropertyDescriptor", [_tmp$3, _p$2]);
  let v_previous;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    v_previous = _ok._0;
  } else {
    return _bind$3;
  }
  const v_calls = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("globalThis");
  const _p$3 = (v_args) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_calls, "push", [v_args]);
  _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$4, "__moondeskWorkspaceFeaturesDispatch", _M0FP36vectie14moondesk_2dweb6bridge8variadic(_p$3));
  const _p$4 = (v_extra) => {
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "root"), "dataset");
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
    const object_39805 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _p$5 = "restore-book";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_39805, "workspace_id", _p$5);
    const _p$6 = "Wiki";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_39805, "workspace_mode", _p$6);
    const _p$7 = "";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_39805, "task_id", _p$7);
    const _p$8 = "";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_39805, "selected_document", _p$8);
    const _p$9 = "";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_39805, "request_prompt", _p$9);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_39805, "chat_count", 0);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_39805, "chat_draft_has_context", false);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_39805, v_extra]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$5, "state", _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "stringify", [object_39805]));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_cont_param, "renderForTest", []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_project = _p$4;
  const _p$5 = "saved-task";
  const _tmp$5 = { _0: "id", _1: _p$5 };
  const _p$6 = "Saved title";
  const _tmp$6 = { _0: "title", _1: _p$6 };
  const _p$7 = "";
  const _tmp$7 = { _0: "document", _1: _p$7 };
  const _p$8 = "user";
  const _tmp$8 = { _0: "role", _1: _p$8 };
  const _p$9 = "Saved conversation";
  const _tmp$9 = { _0: "chat", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, { _0: "content", _1: _p$9 }], 2))]) };
  const _p$10 = "Saved draft";
  const _tmp$10 = { _0: "prompt", _1: _p$10 };
  const _p$11 = "saved.md";
  const _tmp$11 = { _0: "files", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$11]) };
  const _p$12 = "notes";
  const _tmp$12 = { _0: "directory", _1: _p$12 };
  const _tmp$13 = { _0: "chat_scroll", _1: 120 };
  const _tmp$14 = { _0: "open", _1: true };
  const _p$13 = "results";
  const v_saved = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, _tmp$7, _tmp$9, { _0: "position", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, _tmp$11, _tmp$12, _tmp$13, { _0: "panel", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, { _0: "tab", _1: _p$13 }], 2)) }], 5)) }], 5));
  const outcome = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_project, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_cont_param, "restoreForTest", [v_saved, _M0FP36vectie14moondesk_2dweb6bridge7missing, true]);
    const _p$14 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
    const v_automatic = _M0FP36vectie14moondesk_2dweb6bridge4call(v_calls, "at", [_p$14]);
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_automatic, _M0FP36vectie14moondesk_2dweb6bridge4text(0));
    const _p$15 = "restore-thread";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "equal", [_tmp$16, _p$15]);
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_automatic, _M0FP36vectie14moondesk_2dweb6bridge4text(1));
    const _p$16 = "saved-task";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "equal", [_tmp$18, _p$16]);
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_automatic, _M0FP36vectie14moondesk_2dweb6bridge4text(4))]);
    const object_40555 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_40555, _M0FP36vectie14moondesk_2dweb6bridge3get(v_saved, "position")]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_40555, "title", _M0FP36vectie14moondesk_2dweb6bridge3get(v_saved, "title"));
    const _p$17 = "automatic";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_40555, "restore_kind", _p$17);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$19, "deepEqual", [_tmp$20, object_40555]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_cont_param, "restoreStateForTest", []), "pending"), "automaticRestore"), true]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "ordinaryForTest"), "toolbox_open"), false]);
    const _p$18 = "New specialist draft";
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_project, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "request_prompt", _1: _p$18 }, { _0: "chat_draft_has_context", _1: true }], 2))]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_cont_param, "restoreStateForTest", []), "pending"), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_cont_param, "restoreStateForTest", []), "scroll"), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "ordinaryForTest"), "toolbox_open"), false]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_cont_param, "restoreForTest", [v_saved]);
    const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
    const _p$19 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
    const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$22, "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_calls, "at", [_p$19]), _M0FP36vectie14moondesk_2dweb6bridge4text(4))]), "restore_kind");
    const _p$20 = "explicit";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$21, "equal", [_tmp$23, _p$20]);
    const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
    const _p$21 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
    const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$25, "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_calls, "at", [_p$21]), _M0FP36vectie14moondesk_2dweb6bridge4text(4))]), "files");
    const _p$22 = "saved.md";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$24, "deepEqual", [_tmp$26, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$22])]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "ordinaryForTest"), "toolbox_open"), true]);
    const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "ordinaryForTest"), "toolbox_tab");
    const _p$23 = "results";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$27, "equal", [_tmp$28, _p$23]);
    return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
  });
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "close", []);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_previous)) {
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge6global("globalThis");
    const _p$14 = "__moondeskWorkspaceFeaturesDispatch";
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$15, "defineProperty", [_tmp$16, _p$14, v_previous]);
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
  } else {
    _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "__moondeskWorkspaceFeaturesDispatch");
  }
  if (outcome.$tag === 1) {
  } else {
    const _Err = outcome;
    const _cause = _Err._0;
    _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initialize(bindings) {
  const v_learning_view = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_render_learning_for_review = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v__fake_element = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_rendered_text = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_accepted = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v__runtime_element = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_settle_learning = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_all_nodes = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_canonical_binding = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_canonical_source = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_captured_harness = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_empty_journal = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = (v_records) => {
    const _tmp$2 = v_learning_view.val;
    const _p$3 = "suite-review";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "set_serverState", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workspace_id", _1: _p$3 }], 1))]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_learning_view.val, "featureState");
    const _tmp$5 = { _0: "learning_proposals", _1: v_records };
    const _p$4 = "suite-review";
    const _tmp$6 = { _0: "learning_loaded_for", _1: _p$4 };
    const _tmp$7 = { _0: "learning_draft", _1: _M0FP36vectie14moondesk_2dweb6bridge11null__value };
    const _p$5 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "assign", [_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, _tmp$7, { _0: "learning_status", _1: _p$5 }], 4))]);
    return _M0FP36vectie14moondesk_2dweb6bridge4call(v_learning_view.val, "renderLearningTab", []);
  };
  v_render_learning_for_review.val = _p$2;
  const _p$3 = (v_record) => {
    const v_text = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_prior = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "document");
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("globalThis");
    const _p$4 = (v_tag) => _M0FP36vectie14moondesk_2dweb6bridge9construct(v__fake_element.val, [v_tag]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "document", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "createElement", _1: _p$4 }], 1)));
    const _p$5 = (v_node) => {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "textContent")]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "children"), "map", [v_text.val])])]));
      const _p$6 = "\n";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "join", [_p$6]);
    };
    v_text.val = _p$5;
    const outcome = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_text.val, [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_render_learning_for_review.val, [_M0FP36vectie14moondesk_2dweb6bridge4list([v_record])])])));
    const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_prior, _M0FP36vectie14moondesk_2dweb6bridge7missing);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$6)) {
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "document");
    } else {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "document", v_prior);
    }
    if (outcome.$tag === 1) {
      const _Ok = outcome;
      const _x = _Ok._0;
      if (_x.$tag === 1) {
        const _Some = _x;
        const _result = _Some._0;
        return _result;
      }
    } else {
      const _Err = outcome;
      const _failure = _Err._0;
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_failure);
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_rendered_text.val = _p$3;
  const _p$4 = (arg_0) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge9defaultedHRPC15error5Error(arg_0, () => _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_canonical_binding.val, []));
    let v_initial;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_initial = _ok._0;
    } else {
      return _bind$3;
    }
    const _p$5 = "document";
    const _p$6 = "HTMLElement";
    const _p$7 = "Element";
    const _p$8 = "location";
    const _p$9 = "fetch";
    const _p$10 = "addEventListener";
    const _p$11 = "localStorage";
    const _p$12 = "__moondeskWorkspaceFeatureSignal";
    const _p$13 = "__moondeskPendingWorkspaceFeatureSignals";
    const _p$14 = "__moondeskDownloadWorkPackage";
    const _p$15 = "__moondeskCapturedFilesReady";
    const v_globals = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$5, _p$6, _p$7, _p$8, _p$9, _p$10, _p$11, _p$12, _p$13, _p$14, _p$15]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Map");
    const _p$16 = (v_key) => _M0FP36vectie14moondesk_2dweb6bridge4list([v_key, _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "getOwnPropertyDescriptor", [_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), v_key])]);
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_globals, "map", [_p$16]);
    let _tmp$3;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$3 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$2, [_tmp$3]);
    let v_prior;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      v_prior = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$4 = v__runtime_element.val;
    const _p$17 = "root";
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$4, [_p$17]);
    let v_root;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      v_root = _ok._0;
    } else {
      return _bind$6;
    }
    const _tmp$5 = v__runtime_element.val;
    const _p$18 = "document";
    const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$5, [_p$18]);
    let v_document_events;
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      v_document_events = _ok._0;
    } else {
      return _bind$7;
    }
    const _tmp$6 = v__runtime_element.val;
    const _p$19 = "window";
    const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$6, [_p$19]);
    let v_window_events;
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      v_window_events = _ok._0;
    } else {
      return _bind$8;
    }
    const v_requests = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const v_storage_writes = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const _p$20 = "ordinary-browse-workspace";
    const _tmp$7 = { _0: "workspace_id", _1: _p$20 };
    const _p$21 = "";
    const _tmp$8 = { _0: "selected_document", _1: _p$21 };
    const _p$22 = "";
    const v_ambient = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$8, { _0: "task_id", _1: _p$22 }, { _0: "chat_count", _1: 0 }], 4));
    const _p$23 = (v_binding) => {
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset");
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
      const object_15737 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_15737, v_ambient]);
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_15737, "captured_work", v_binding);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$9, "state", _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "stringify", [object_15737]));
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_project = _p$23;
    const _p$24 = (v_binding) => {
      const v_query = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URLSearchParams"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_binding, "target_query")]);
      const _p$25 = "work_output_command";
      const _p$26 = "command_id";
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$25, _p$26]);
      const _p$27 = "work_output_path";
      const _p$28 = "path";
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$27, _p$28]);
      const _p$29 = "work_output_evidence";
      const _p$30 = "evidence_id";
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$9, _tmp$10, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$29, _p$30])]));
      const _bind$10 = _bind$9.len;
      const _bind$11 = _bind$9.buf;
      let _tmp$11 = 0;
      while (true) {
        const _ = _tmp$11;
        if (_ < _bind$10) {
          const item_15875 = _bind$11[_];
          const v_key = _M0FP36vectie14moondesk_2dweb6bridge3get(item_15875, "0");
          const v_field = _M0FP36vectie14moondesk_2dweb6bridge3get(item_15875, "1");
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_binding, "output_hint"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_field)))) {
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_query, "set", [v_key, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_binding, "output_hint"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_field))]);
          }
          _tmp$11 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6global("globalThis");
      const _p$31 = `?${_M0FP36vectie14moondesk_2dweb6bridge4text(v_query)}`;
      const _tmp$13 = { _0: "search", _1: _p$31 };
      const _p$32 = `https://desk.invalid/?${_M0FP36vectie14moondesk_2dweb6bridge4text(v_query)}`;
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$12, "location", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, { _0: "href", _1: _p$32 }], 2)));
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_navigate = _p$24;
    const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_project, [v_initial]);
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      _ok._0;
    } else {
      return _bind$9;
    }
    const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_navigate, [v_initial]);
    if (_bind$10.$tag === 1) {
      const _ok = _bind$10;
      _ok._0;
    } else {
      return _bind$10;
    }
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6global("globalThis");
    const _tmp$11 = { _0: "HTMLElement", _1: v__runtime_element.val };
    const _tmp$12 = { _0: "Element", _1: v__runtime_element.val };
    const _p$25 = "loading";
    const _tmp$13 = { _0: "readyState", _1: _p$25 };
    const _tmp$14 = v__runtime_element.val;
    const _p$26 = "html";
    const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$14, [_p$26]);
    let _tmp$15;
    if (_bind$11.$tag === 1) {
      const _ok = _bind$11;
      _tmp$15 = _ok._0;
    } else {
      return _bind$11;
    }
    const _tmp$16 = { _0: "documentElement", _1: _tmp$15 };
    const _p$27 = (v_tag) => _M0FP36vectie14moondesk_2dweb6bridge9construct(v__runtime_element.val, [v_tag]);
    const _tmp$17 = { _0: "createElement", _1: _p$27 };
    const _p$28 = (v_selector) => {
      const _p$29 = "[data-testid=\"workspace-feature-overlays\"]";
      const _p$30 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_selector, _p$29);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$30)) {
        return v_root;
      } else {
        return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      }
    };
    const _tmp$18 = { _0: "querySelector", _1: _p$28 };
    const _p$29 = () => _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const _tmp$19 = { _0: "querySelectorAll", _1: _p$29 };
    const _p$30 = (v_args) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_document_events, "addEventListener", _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_args])]));
    const _tmp$20 = { _0: "document", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, _tmp$16, _tmp$17, _tmp$18, _tmp$19, { _0: "addEventListener", _1: _M0FP36vectie14moondesk_2dweb6bridge8variadic(_p$30) }], 6)) };
    const _p$31 = (v_args) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_window_events, "addEventListener", _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_args])]));
    const _tmp$21 = { _0: "addEventListener", _1: _M0FP36vectie14moondesk_2dweb6bridge8variadic(_p$31) };
    const _p$32 = () => _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    const _tmp$22 = { _0: "getItem", _1: _p$32 };
    const _p$33 = (v_args) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_storage_writes, "push", [v_args]);
    const _tmp$23 = { _0: "localStorage", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$22, { _0: "setItem", _1: _M0FP36vectie14moondesk_2dweb6bridge8variadic(_p$33) }], 2)) };
    const _p$34 = (v_url, arg_1) => {
      const v_options = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
      const _p$35 = "/api/learning-proposals";
      const _p$36 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_url, "startsWith", [_p$35]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$36)) {
        const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
        const _tmp$25 = { _0: "ok", _1: true };
        const _p$37 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$2, _err_cont$2) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "conversations", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) }], 1)))));
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$24, "resolve", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$25, { _0: "json", _1: _p$37 }], 2))]);
      }
      const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
      const _p$37 = (v_resolve, v_reject) => {
        const _tmp$25 = { _0: "url", _1: v_url };
        const _tmp$26 = { _0: "options", _1: v_options };
        const _tmp$27 = { _0: "body", _1: _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(v_options, "body"), () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_options, "body")])) };
        const _p$38 = (v_payload) => {
          const _tmp$28 = { _0: "ok", _1: true };
          const _p$39 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$2, _err_cont$2) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(v_payload)));
          return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_resolve, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$28, { _0: "json", _1: _p$39 }], 2))]);
        };
        const _tmp$28 = { _0: "succeed", _1: _p$38 };
        const _p$39 = () => {
          const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$40 = "uncertain transport";
          return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reject, [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$29, [_p$40])]);
        };
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_requests, "push", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$25, _tmp$26, _tmp$27, _tmp$28, { _0: "fail", _1: _p$39 }], 5))]);
      };
      return _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$24, [_p$37]);
    };
    const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "assign", [_tmp$10, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$11, _tmp$12, _tmp$20, _tmp$21, _tmp$23, { _0: "fetch", _1: _p$34 }], 6))]);
    if (_bind$12.$tag === 1) {
      const _ok = _bind$12;
      _ok._0;
    } else {
      return _bind$12;
    }
    const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "instantiate");
    const _p$35 = "./workspace-features-runtime.js";
    const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$24, [_p$35, _M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "defer_start", _1: false }], 1))]);
    let v_instance;
    if (_bind$13.$tag === 1) {
      const _ok = _bind$13;
      v_instance = _ok._0;
    } else {
      return _bind$13;
    }
    const _tmp$25 = { _0: "emitForTest", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_instance, "emit") };
    const _tmp$26 = { _0: "renderForTest", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_instance, "render") };
    const _tmp$27 = { _0: "installForTest", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_instance, "install") };
    const _tmp$28 = { _0: "restoreForTest", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_instance, "restoreTask") };
    const _p$36 = () => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "pending", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(v_instance, "get_pendingTaskTransition", []) }, { _0: "scroll", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(v_instance, "get_pendingTaskScroll", []) }], 2));
    const v_imported = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$25, _tmp$26, _tmp$27, _tmp$28, { _0: "restoreStateForTest", _1: _p$36 }, { _0: "ordinaryForTest", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_instance, "featureState") }, { _0: "capturedForTest", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_instance, "get_capturedLearning") }], 7));
    const v_signal = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "__moondeskWorkspaceFeatureSignal");
    const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_imported, "installForTest", []);
    if (_bind$14.$tag === 1) {
      const _ok = _bind$14;
      _ok._0;
    } else {
      return _bind$14;
    }
    const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_settle_learning.val, []);
    let _tmp$29;
    if (_bind$15.$tag === 1) {
      const _ok = _bind$15;
      _tmp$29 = _ok._0;
    } else {
      return _bind$15;
    }
    const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$29, (_cont_param) => {
      let _err;
      _L: {
        const _bind$17 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS918(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS4558State__0(_cont_param, bindings, v_all_nodes, v_canonical_source, v_initial, v_prior, v_root, v_document_events, v_window_events, v_requests, v_storage_writes, v_project, v_navigate, v_imported, v_signal));
        let _tmp$30;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$30 = _ok._0;
        } else {
          const _err$2 = _bind$17;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$31 = _tmp$30;
        if (_tmp$31.$tag === 1) {
          const _Some = _tmp$31;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$30;
    if (_bind$16.$tag === 1) {
      const _ok = _bind$16;
      _tmp$30 = _ok._0;
    } else {
      return _bind$16;
    }
    const _tmp$31 = _tmp$30;
    if (_tmp$31.$tag === 1) {
      const _Some = _tmp$31;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS918(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS4558State__0(_payload, bindings, v_all_nodes, v_canonical_source, v_initial, v_prior, v_root, v_document_events, v_window_events, v_requests, v_storage_writes, v_project, v_navigate, v_imported, v_signal));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_captured_harness.val = _p$4;
  const _p$5 = (v_harness, arg_1, arg_2) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_index = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => 0);
    const v_workspace = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_2, () => {
      const _p$6 = "book-A";
      return _p$6;
    });
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_harness, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_index)), "succeed", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workspace_id", _1: v_workspace }, { _0: "proposals", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) }], 2))]);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_settle_learning.val, []);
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
        const _bind$6 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS4938State__0(_cont_param));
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
      return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS4938State__0(_payload));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_empty_journal.val = _p$5;
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$6 = "Learning Review transitions are immutable and preserve decision counts";
  const _p$7 = () => {
    const _p$8 = "one";
    const _tmp$3 = { _0: "id", _1: _p$8 };
    const _p$9 = "proposed";
    const _tmp$4 = { _0: "status", _1: _p$9 };
    const _p$10 = "First";
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, { _0: "detail", _1: _p$10 }], 3));
    const _p$11 = "two";
    const _tmp$6 = { _0: "id", _1: _p$11 };
    const _p$12 = "accepted";
    const _tmp$7 = { _0: "status", _1: _p$12 };
    const _p$13 = "Second";
    const v_current = _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$5, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, _tmp$7, { _0: "detail", _1: _p$13 }], 3))]);
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "learningProposalTransition");
    const _p$14 = "one";
    const _tmp$9 = { _0: "id", _1: _p$14 };
    const _p$15 = "accepted";
    const _tmp$10 = { _0: "status", _1: _p$15 };
    const _p$16 = "First";
    const v_next = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [v_current, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$9, _tmp$10, { _0: "detail", _1: _p$16 }], 3))]);
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$17 = (v_item) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "id");
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_next, "map", [_p$17]);
    const _p$18 = "one";
    const _p$19 = "two";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "deepEqual", [_tmp$12, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$18, _p$19])]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "learningProposalCounts"), [v_next]), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "proposed", _1: 0 }, { _0: "accepted", _1: 2 }, { _0: "rejected", _1: 0 }], 3))]);
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_current, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "status");
    const _p$20 = "proposed";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "equal", [_tmp$14, _p$20]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$6, _p$7]);
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$8 = "Book learning distinguishes persistence, per-item legacy migration, and failed saves";
  const _p$9 = () => {
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "learningBookState");
    const _p$10 = "accepted";
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: _p$10 }], 1))]), "action");
    const _p$11 = "Save to book";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "equal", [_tmp$6, _p$11]);
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "learningBookState");
    const _p$12 = "proposed";
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: _p$12 }], 1))]), "action");
    const _p$13 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "equal", [_tmp$9, _p$13]);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "learningBookState");
    const _p$14 = "rejected";
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: _p$14 }], 1))]), "action");
    const _p$15 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "equal", [_tmp$12, _p$15]);
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "learningBookState");
    const _p$16 = "accepted";
    const _tmp$14 = { _0: "status", _1: _p$16 };
    const _p$17 = "unsupported";
    const v_local = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, { _0: "book_learning", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: _p$17 }], 1)) }], 2))]);
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_local, "label");
    const _p$18 = "Desk only";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "equal", [_tmp$16, _p$18]);
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_local, "action");
    const _p$19 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "equal", [_tmp$18, _p$19]);
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_local, "message");
    const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$20 = "not saved to a Book";
    const _p$21 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$19, "match", [_tmp$20, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$21, [_p$20, _p$21])]);
    const _p$22 = "pending";
    const _p$23 = "failed";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$22, _p$23]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$22 = 0;
    while (true) {
      const _ = _tmp$22;
      if (_ < _bind$4) {
        const item_1742 = _bind$5[_];
        const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "learningBookState");
        const _p$24 = "accepted";
        const v_state = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$23, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: _p$24 }, { _0: "book_learning", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: item_1742 }], 1)) }], 2))]);
        const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "action");
        const _p$25 = "Retry book save";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$24, "equal", [_tmp$25, _p$25]);
        const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "message");
        const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$26 = "not yet saved";
        const _p$27 = "";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$26, "match", [_tmp$27, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$28, [_p$26, _p$27])]);
        _tmp$22 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "learningBookState");
    const _p$24 = "accepted";
    const _tmp$25 = { _0: "status", _1: _p$24 };
    const _p$25 = "failed";
    const _tmp$26 = { _0: "status", _1: _p$25 };
    const _p$26 = "learning_book_content_conflict";
    const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$24, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$25, { _0: "book_learning", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$26, { _0: "error", _1: _p$26 }], 2)) }], 2))]), "message");
    const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$27 = "Nothing was overwritten";
    const _p$28 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$23, "match", [_tmp$27, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$28, [_p$27, _p$28])]);
    const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "learningBookState");
    const _p$29 = "accepted";
    const _tmp$30 = { _0: "status", _1: _p$29 };
    const _p$30 = "persisted";
    const v_saved = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$29, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$30, { _0: "book_learning", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: _p$30 }], 1)) }], 2))]);
    const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_saved, "action");
    const _p$31 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$31, "equal", [_tmp$32, _p$31]);
    const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_saved, "message");
    const _p$32 = "Saved to this book’s portable learning";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$33, "equal", [_tmp$34, _p$32]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$8, _p$9]);
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$10 = "Learning read and save completions stay with the captured workspace and latest request";
  const _p$11 = () => {
    const _p$12 = "A";
    const v_old_read_a = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workspaceId", _1: _p$12 }, { _0: "generation", _1: 1 }], 2));
    const _p$13 = "B";
    const v_read_b = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workspaceId", _1: _p$13 }, { _0: "generation", _1: 2 }], 2));
    const _p$14 = "A";
    const v_latest_read_a = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workspaceId", _1: _p$14 }, { _0: "generation", _1: 3 }], 2));
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "learningRequestMatches");
    const _p$15 = "B";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [v_old_read_a, _p$15, 2]), false]);
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "learningRequestMatches");
    const _p$16 = "A";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [v_old_read_a, _p$16, 3]), false]);
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "learningRequestMatches");
    const _p$17 = "A";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [v_read_b, _p$17, 3]), false]);
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "learningRequestMatches");
    const _p$18 = "A";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [v_latest_read_a, _p$18, 3]), true]);
    const _p$19 = "A";
    const v_save_a = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workspaceId", _1: _p$19 }, { _0: "generation", _1: 4 }], 2));
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "learningRequestMatches");
    const _p$20 = "A";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$14, [v_latest_read_a, _p$20, 4]), false]);
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "learningRequestMatches");
    const _p$21 = "A";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$16, [v_save_a, _p$21, 4]), true]);
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "learningRequestMatches");
    const _p$22 = "B";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$18, [v_save_a, _p$22, 5]), false]);
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "learningRequestMatches");
    const _p$23 = "A";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$19, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$20, [v_save_a, _p$23, 6]), false]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$10, _p$11]);
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$12 = "Task recipe validation reports only missing required decisions";
  const _p$13 = () => {
    const _p$14 = "audience";
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "key", _1: _p$14 }, { _0: "required", _1: true }], 2));
    const _p$15 = "tone";
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "key", _1: _p$15 }, { _0: "required", _1: false }], 2));
    const _p$16 = "period";
    const v_recipe = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fields", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$6, _tmp$7, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "key", _1: _p$16 }, { _0: "required", _1: true }], 2))]) }], 1));
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "taskRecipeMissingFields");
    const _p$17 = "Board";
    const _tmp$10 = { _0: "audience", _1: _p$17 };
    const _p$18 = "";
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [v_recipe, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, { _0: "tone", _1: _p$18 }], 2))]);
    const _p$19 = "period";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "deepEqual", [_tmp$11, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$19])]);
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "taskRecipeMissingFields");
    const _p$20 = "Board";
    const _tmp$14 = { _0: "audience", _1: _p$20 };
    const _p$21 = "Q3";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [v_recipe, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, { _0: "period", _1: _p$21 }], 2))]), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_p$12, _p$13]);
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$14 = "Source subscription transitions are immutable and preserve setup state";
  const _p$15 = () => {
    const _p$16 = "source-one";
    const _tmp$7 = { _0: "id", _1: _p$16 };
    const _p$17 = "needs_setup";
    const _tmp$8 = { _0: "status", _1: _p$17 };
    const _p$18 = "Reports";
    const v_pending = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$8, { _0: "title", _1: _p$18 }], 3));
    const _p$19 = "source-two";
    const _tmp$9 = { _0: "id", _1: _p$19 };
    const _p$20 = "active";
    const _tmp$10 = { _0: "status", _1: _p$20 };
    const _p$21 = "Feed";
    const v_current = _M0FP36vectie14moondesk_2dweb6bridge4list([v_pending, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$9, _tmp$10, { _0: "title", _1: _p$21 }], 3))]);
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "sourceSubscriptionTransition");
    const object_3939 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_3939, v_pending]);
    const _p$22 = "active";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_3939, "status", _p$22);
    const _p$23 = "goal-one";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_3939, "standing_goal_id", _p$23);
    const v_next = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [v_current, object_3939]);
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$24 = (v_item) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "id");
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_next, "map", [_p$24]);
    const _p$25 = "source-one";
    const _p$26 = "source-two";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "deepEqual", [_tmp$13, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$25, _p$26])]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "sourceSubscriptionCounts"), [v_next]), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "active", _1: 2 }, { _0: "needs_setup", _1: 0 }], 2))]);
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_current, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "status");
    const _p$27 = "needs_setup";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "equal", [_tmp$15, _p$27]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$14, _p$15]);
  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$16 = "Review room projection pins decisions first and deduplicates participants";
  const _p$17 = () => {
    const _p$18 = "open";
    const _tmp$8 = { _0: "id", _1: _p$18 };
    const _p$19 = "thread";
    const _tmp$9 = { _0: "kind", _1: _p$19 };
    const _p$20 = "You";
    const _tmp$10 = { _0: "author", _1: _p$20 };
    const _p$21 = "Alex";
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, _tmp$9, _tmp$10, { _0: "assigned_to", _1: _p$21 }, { _0: "pinned", _1: false }], 5));
    const _p$22 = "reply";
    const _tmp$12 = { _0: "id", _1: _p$22 };
    const _p$23 = "reply";
    const _tmp$13 = { _0: "kind", _1: _p$23 };
    const _p$24 = "Agent";
    const _tmp$14 = { _0: "author", _1: _p$24 };
    const _p$25 = "";
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$12, _tmp$13, _tmp$14, { _0: "assigned_to", _1: _p$25 }], 4));
    const _p$26 = "pinned";
    const _tmp$16 = { _0: "id", _1: _p$26 };
    const _p$27 = "thread";
    const _tmp$17 = { _0: "kind", _1: _p$27 };
    const _p$28 = "Alex";
    const _tmp$18 = { _0: "author", _1: _p$28 };
    const _p$29 = "Agent";
    const v_records = _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$11, _tmp$15, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$16, _tmp$17, _tmp$18, { _0: "assigned_to", _1: _p$29 }, { _0: "pinned", _1: true }], 5))]);
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "reviewRoomProjection");
    const _p$30 = "You";
    const v_room = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$19, [v_records, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$30])]);
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_room, "threads");
    const _p$31 = (v_item) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "id");
    const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$21, "map", [_p$31]);
    const _p$32 = "pinned";
    const _p$33 = "open";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$20, "deepEqual", [_tmp$22, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$32, _p$33])]);
    const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_room, "participants");
    const _p$34 = "You";
    const _p$35 = "Alex";
    const _p$36 = "Agent";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$23, "deepEqual", [_tmp$24, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$34, _p$35, _p$36])]);
    const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$37 = (v_item) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "id");
    const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_records, "map", [_p$37]);
    const _p$38 = "open";
    const _p$39 = "reply";
    const _p$40 = "pinned";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$25, "deepEqual", [_tmp$26, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$38, _p$39, _p$40])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$16, _p$17]);
  const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$18 = "Review packages are bounded, grouped, and HTML escaped";
  const _p$19 = () => {
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "reviewPackageFromState");
    const _p$20 = "Board <Book>";
    const _tmp$10 = { _0: "workspace", _1: _p$20 };
    const _p$21 = "documents/brief.docx";
    const _tmp$11 = { _0: "selected_document", _1: _p$21 };
    const _p$22 = "tool";
    const _tmp$12 = { _0: "role", _1: _p$22 };
    const _p$23 = "hidden";
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$12, { _0: "content", _1: _p$23 }], 2));
    const _p$24 = "user";
    const _tmp$14 = { _0: "role", _1: _p$24 };
    const _p$25 = "Check <script>alert(1)</script>";
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, _tmp$11, { _0: "chat", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$13, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, { _0: "content", _1: _p$25 }], 2))]) }], 3));
    const _p$26 = "decision";
    const _tmp$16 = { _0: "id", _1: _p$26 };
    const _p$27 = "thread";
    const _tmp$17 = { _0: "kind", _1: _p$27 };
    const _p$28 = "Approve";
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$16, _tmp$17, { _0: "detail", _1: _p$28 }, { _0: "pinned", _1: true }], 4));
    const _p$29 = "reply";
    const _tmp$19 = { _0: "id", _1: _p$29 };
    const _p$30 = "reply";
    const _tmp$20 = { _0: "kind", _1: _p$30 };
    const _p$31 = "decision";
    const _tmp$21 = { _0: "thread_id", _1: _p$31 };
    const _p$32 = "Alex";
    const _tmp$22 = { _0: "author", _1: _p$32 };
    const _p$33 = "Agreed";
    const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$18, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$19, _tmp$20, _tmp$21, _tmp$22, { _0: "detail", _1: _p$33 }], 5))]);
    const _p$34 = "Forecast";
    const _tmp$24 = { _0: "label", _1: _p$34 };
    const _p$35 = "workspace";
    const _tmp$25 = { _0: "type", _1: _p$35 };
    const _p$36 = "data/forecast.xlsx";
    const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$24, _tmp$25, { _0: "value", _1: _p$36 }], 3))]);
    const _p$37 = "2026-09-04T15:00:00Z";
    const v_package_data = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_tmp$15, _tmp$23, _tmp$26, _p$37]);
    const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_package_data, "contract");
    const _p$38 = "moondesk.review-package.v1";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$27, "equal", [_tmp$28, _p$38]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_package_data, "conversation"), "length"), 1]);
    const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_package_data, "discussions"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "replies"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "author");
    const _p$39 = "Alex";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$29, "equal", [_tmp$30, _p$39]);
    const v_html = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "reviewPackageHtml"), [v_package_data]);
    const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$40 = "moondesk.review-package.v1";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$31, "equal", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_html, "includes", [_p$40]), true]);
    const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$41 = "<script>alert(1)</script>";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$32, "equal", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_html, "includes", [_p$41]), false]);
    const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$42 = "&lt;script&gt;alert(1)&lt;/script&gt;";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$33, "equal", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_html, "includes", [_p$42]), true]);
    const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$43 = "Pinned decisions";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$34, "equal", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_html, "includes", [_p$43]), true]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_p$18, _p$19]);
  const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$20 = "chat projection fingerprint is constant-size and changes with streamed tails";
  const _p$21 = () => {
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "chatProjectionFingerprint");
    const _p$22 = "task-1";
    const _tmp$11 = { _0: "task_id", _1: _p$22 };
    const _tmp$12 = { _0: "chat_count", _1: 240 };
    const _p$23 = "100";
    const _tmp$13 = { _0: "chat_revision", _1: _p$23 };
    const _p$24 = "assistant-stream";
    const _tmp$14 = { _0: "chat_tail_role", _1: _p$24 };
    const _p$25 = _M0FP36vectie14moondesk_2dweb6bridge6number(1024) * _M0FP36vectie14moondesk_2dweb6bridge6number(1024);
    const v_first = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$11, _tmp$12, _tmp$13, _tmp$14, { _0: "chat_tail_bytes", _1: _p$25 }], 5))]);
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "chatProjectionFingerprint");
    const _p$26 = "task-1";
    const _tmp$16 = { _0: "task_id", _1: _p$26 };
    const _tmp$17 = { _0: "chat_count", _1: 240 };
    const _p$27 = "101";
    const _tmp$18 = { _0: "chat_revision", _1: _p$27 };
    const _p$28 = "assistant-stream";
    const _tmp$19 = { _0: "chat_tail_role", _1: _p$28 };
    const _p$29 = _M0FP36vectie14moondesk_2dweb6bridge6number(1024) * _M0FP36vectie14moondesk_2dweb6bridge6number(1024);
    const v_next = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$15, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$16, _tmp$17, _tmp$18, _tmp$19, { _0: "chat_tail_bytes", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(_p$29, 64) }], 5))]);
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$30 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_first, "length"), 64, "<");
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$20, "equal", [_p$30, true]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "notEqual", [v_first, v_next]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$20, _p$21]);
  const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$22 = "Find and Add exposes distinct user-facing providers";
  const _p$23 = () => {
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$24 = "files";
    const _p$25 = "semantic";
    const _p$26 = "structure";
    const _p$27 = "code";
    const _p$28 = "issues";
    const _p$29 = "work";
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$24, _p$25, _p$26, _p$27, _p$28, _p$29]), "map", [_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "modeLabel")]);
    const _p$30 = "Exact";
    const _p$31 = "Meaning";
    const _p$32 = "Structure";
    const _p$33 = "Code";
    const _p$34 = "Issues";
    const _p$35 = "Work";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "deepEqual", [_tmp$12, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$30, _p$31, _p$32, _p$33, _p$34, _p$35])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_p$22, _p$23]);
  const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$24 = "Typed document locations have stable human labels";
  const _p$25 = () => {
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "typedLocationLabel");
    const _p$26 = "Revenue";
    const _tmp$14 = { _0: "sheet", _1: _p$26 };
    const _p$27 = "B12:D12";
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, { _0: "cell_range", _1: _p$27 }], 2))]);
    const _p$28 = "Revenue · B12:D12";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "equal", [_tmp$15, _p$28]);
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "typedLocationLabel"), [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "slide", _1: 4 }], 1))]);
    const _p$29 = "slide 4";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "equal", [_tmp$17, _p$29]);
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "typedLocationLabel");
    const _tmp$20 = { _0: "page", _1: 2 };
    const _p$30 = "Risks";
    const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$19, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$20, { _0: "section", _1: _p$30 }], 2))]);
    const _p$31 = "page 2 · Risks";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$18, "equal", [_tmp$21, _p$31]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_p$24, _p$25]);
  const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$26 = "Office review categorizes content, formula, formatting, and layout";
  const _p$27 = () => {
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "changeCategory");
    const _p$28 = "A";
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "text", _1: _p$28 }], 1));
    const _p$29 = "B";
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$14, [_tmp$15, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "text", _1: _p$29 }], 1))]);
    const _p$30 = "content";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "equal", [_tmp$16, _p$30]);
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "changeCategory");
    const _p$31 = "=A1";
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "formula", _1: _p$31 }], 1));
    const _p$32 = "=A2";
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$18, [_tmp$19, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "formula", _1: _p$32 }], 1))]);
    const _p$33 = "formula";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "equal", [_tmp$20, _p$33]);
    const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "changeCategory");
    const _p$34 = "A";
    const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "text", _1: _p$34 }, { _0: "bold", _1: false }], 2));
    const _p$35 = "A";
    const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$22, [_tmp$23, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "text", _1: _p$35 }, { _0: "bold", _1: true }], 2))]);
    const _p$36 = "formatting";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$21, "equal", [_tmp$24, _p$36]);
    const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "changeCategory");
    const _p$37 = "A";
    const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "text", _1: _p$37 }, { _0: "x", _1: 1 }], 2));
    const _p$38 = "A";
    const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$26, [_tmp$27, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "text", _1: _p$38 }, { _0: "x", _1: 2 }], 2))]);
    const _p$39 = "layout";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$25, "equal", [_tmp$28, _p$39]);
    const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "officeReviewChanges");
    const _p$40 = "pptx";
    const _tmp$31 = { _0: "kind", _1: _p$40 };
    const _p$41 = "A";
    const _tmp$32 = { _0: "before", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "text", _1: _p$41 }, { _0: "x", _1: 1 }, { _0: "y", _1: 2 }, { _0: "width", _1: 3 }, { _0: "height", _1: 4 }], 5)) };
    const _p$42 = "B";
    const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$30, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$31, _tmp$32, { _0: "after", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "text", _1: _p$42 }, { _0: "x", _1: 2 }, { _0: "y", _1: 2 }, { _0: "width", _1: 4 }, { _0: "height", _1: 4 }], 5)) }], 3))]);
    const _p$43 = "Text changed";
    const _p$44 = "Position changed";
    const _p$45 = "Size changed";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$29, "deepEqual", [_tmp$33, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$43, _p$44, _p$45])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [_p$26, _p$27]);
  const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$28 = "History compare filters semantic change categories";
  const _p$29 = () => {
    const _p$30 = "A1";
    const _tmp$14 = { _0: "reference", _1: _p$30 };
    const _p$31 = "1";
    const _tmp$15 = { _0: "text", _1: _p$31 };
    const _p$32 = "=1";
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, _tmp$15, { _0: "formula", _1: _p$32 }], 3));
    const _p$33 = "A2";
    const _tmp$17 = { _0: "reference", _1: _p$33 };
    const _p$34 = "Draft";
    const v_left = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "items", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$16, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$17, { _0: "text", _1: _p$34 }, { _0: "bold", _1: false }], 3))]) }], 1));
    const _p$35 = "A1";
    const _tmp$18 = { _0: "reference", _1: _p$35 };
    const _p$36 = "2";
    const _tmp$19 = { _0: "text", _1: _p$36 };
    const _p$37 = "=2";
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$18, _tmp$19, { _0: "formula", _1: _p$37 }], 3));
    const _p$38 = "A2";
    const _tmp$21 = { _0: "reference", _1: _p$38 };
    const _p$39 = "Draft";
    const v_right = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "items", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$20, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$21, { _0: "text", _1: _p$39 }, { _0: "bold", _1: true }], 3))]) }], 1));
    const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "historyChanges");
    const _p$40 = "all";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$22, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$23, [v_left, v_right, _p$40]), "length"), 2]);
    const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "historyChanges");
    const _p$41 = "formula";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$24, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$25, [v_left, v_right, _p$41]), "length"), 1]);
    const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "historyChanges");
    const _p$42 = "formatting";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$26, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$27, [v_left, v_right, _p$42]), "length"), 1]);
    const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "historyChanges");
    const _p$43 = "content";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$28, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$29, [v_left, v_right, _p$43]), "length"), 0]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [_p$28, _p$29]);
  const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$30 = "Persisted visible text is bounded before it enters local UI archives";
  const _p$31 = () => {
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "boundedText");
    const _p$32 = "  hello   world  ";
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$16, [_p$32]);
    const _p$33 = "hello world";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "equal", [_tmp$17, _p$33]);
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "boundedText");
    const _p$34 = "abcdef";
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$19, [_p$34, 5]);
    const _p$35 = "abcd…";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$18, "equal", [_tmp$20, _p$35]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$14, [_p$30, _p$31]);
  const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$32 = "Concurrent follow-up drafts merge by stable turn identity";
  const _p$33 = () => {
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "mergeFollowupQueues");
    const _p$34 = "remote";
    const _tmp$18 = { _0: "id", _1: _p$34 };
    const _p$35 = "remote turn";
    const _tmp$19 = { _0: "text", _1: _p$35 };
    const _p$36 = "draft";
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$18, _tmp$19, { _0: "state", _1: _p$36 }], 3));
    const _p$37 = "shared";
    const _tmp$21 = { _0: "id", _1: _p$37 };
    const _p$38 = "older text";
    const _tmp$22 = { _0: "text", _1: _p$38 };
    const _p$39 = "draft";
    const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$20, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$21, _tmp$22, { _0: "state", _1: _p$39 }], 3))]);
    const _p$40 = "shared";
    const _tmp$24 = { _0: "id", _1: _p$40 };
    const _p$41 = "edited locally";
    const _tmp$25 = { _0: "text", _1: _p$41 };
    const _p$42 = "draft";
    const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$24, _tmp$25, { _0: "state", _1: _p$42 }], 3));
    const _p$43 = "local";
    const _tmp$27 = { _0: "id", _1: _p$43 };
    const _p$44 = "local turn";
    const _tmp$28 = { _0: "text", _1: _p$44 };
    const _p$45 = "draft";
    const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$17, [_tmp$23, _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$26, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$27, _tmp$28, { _0: "state", _1: _p$45 }], 3))])]);
    const _p$46 = (v_item) => _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "id"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "text")]);
    const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$29, "map", [_p$46]);
    const _p$47 = "remote";
    const _p$48 = "remote turn";
    const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$47, _p$48]);
    const _p$49 = "shared";
    const _p$50 = "edited locally";
    const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$49, _p$50]);
    const _p$51 = "local";
    const _p$52 = "local turn";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "deepEqual", [_tmp$30, _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$31, _tmp$32, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$51, _p$52])])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$15, [_p$32, _p$33]);
  const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$34 = "follow-ups advance only after a real busy-to-idle transition";
  const _p$35 = () => {
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "shouldAutoSendFollowup"), [_M0FP36vectie14moondesk_2dweb6bridge11null__value, false, false]), false]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "shouldAutoSendFollowup"), [false, false, false]), false]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "shouldAutoSendFollowup"), [true, true, false]), false]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "shouldAutoSendFollowup"), [true, false, false]), true]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "shouldAutoSendFollowup"), [true, false, true]), false]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$16, [_p$34, _p$35]);
  const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$36 = "explicit new conversations cannot be auto-restored over by document history";
  const _p$37 = () => {
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "shouldRestoreDocumentThread");
    const _p$38 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$18, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$19, [_p$38, 0, false]), true]);
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "shouldRestoreDocumentThread");
    const _p$39 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$20, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$21, [_p$39, 0, true]), false]);
    const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "shouldRestoreDocumentThread");
    const _p$40 = "task-one";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$22, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$23, [_p$40, 0, false]), false]);
    const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "shouldRestoreDocumentThread");
    const _p$41 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$24, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$25, [_p$41, 2, false]), false]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$17, [_p$36, _p$37]);
  const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$38 = "continuation inspection anchors explicitly bypass client route interception";
  const _p$39 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "readFile");
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge6global("URL");
    const _p$40 = "./main/work_continuation_outputs.mbt";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$20, [_p$40, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "meta"), "url")]);
    let _tmp$21;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$21 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$22 = _tmp$21;
    const _p$41 = "utf8";
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$19, [_tmp$22, _p$41]);
    let _tmp$23;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$23 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$23, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5078State__0(_cont_param, bindings));
        let _tmp$24;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$24 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$25 = _tmp$24;
        if (_tmp$25.$tag === 1) {
          const _Some = _tmp$25;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$24;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$24 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$25 = _tmp$24;
    if (_tmp$25.$tag === 1) {
      const _Some = _tmp$25;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5078State__0(_payload, bindings));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$18, [_p$38, _p$39]);
  const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "instantiate");
  const _p$40 = "./workspace-features-runtime.js";
  v_learning_view.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$19, [_p$40, _M0FP36vectie14moondesk_2dweb6bridge6global("globalThis")]);
  v__fake_element.val = _M0FP36vectie14moondesk_2dweb6bridge7factory((arguments$$) => {
    const instance_10750 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "create", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "prototype")]);
    const _p$41 = (v_children) => {
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_10750, "children"), "push", _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_children])]));
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(instance_10750, "append", _M0FP36vectie14moondesk_2dweb6bridge8variadic(_p$41));
    const _p$42 = () => _M0FP36vectie14moondesk_2dweb6bridge7missing;
    _M0FP36vectie14moondesk_2dweb6bridge3put(instance_10750, "setAttribute", _p$42);
    const _p$43 = () => _M0FP36vectie14moondesk_2dweb6bridge7missing;
    _M0FP36vectie14moondesk_2dweb6bridge3put(instance_10750, "addEventListener", _p$43);
    const _p$44 = (v_tag) => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_10750, "tagName", v_tag);
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_10750, "children", _M0FP36vectie14moondesk_2dweb6bridge4list([]));
      const _p$45 = "";
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_10750, "textContent", _p$45);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_p$44, arguments$$);
    return instance_10750;
  }, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$41 = "memory/beliefs/desk-not-a-real-file.md";
  const v_path = _p$41;
  const _p$42 = "lesson";
  const _tmp$20 = { _0: "id", _1: _p$42 };
  const _p$43 = "preference";
  const _tmp$21 = { _0: "kind", _1: _p$43 };
  const _p$44 = "Keep guidance";
  const _tmp$22 = { _0: "detail", _1: _p$44 };
  const _p$45 = "accepted";
  v_accepted.val = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$20, _tmp$21, _tmp$22, { _0: "status", _1: _p$45 }], 4));
  const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$46 = "unsupported SuiteRoot row explains the destination and never displays an unwritten Book path";
  const _p$47 = () => {
    const _tmp$24 = v_rendered_text.val;
    const object_11640 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_11640, v_accepted.val]);
    const _p$48 = "unsupported";
    const _tmp$25 = { _0: "status", _1: _p$48 };
    const _tmp$26 = { _0: "path", _1: v_path };
    const _p$49 = "learning_requires_moonbook";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_11640, "book_learning", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$25, _tmp$26, { _0: "error", _1: _p$49 }], 3)));
    const v_output = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$24, [object_11640]);
    const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$50 = "Desk only";
    const _p$51 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$27, "match", [v_output, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$28, [_p$50, _p$51])]);
    const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$52 = "Accepted for Desk guidance, but not saved to a Book";
    const _p$53 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$29, "match", [v_output, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$30, [_p$52, _p$53])]);
    const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$54 = "Select a MoonBook workspace";
    const _p$55 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$31, "match", [v_output, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$32, [_p$54, _p$55])]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_output, "includes", [v_path]), false]);
    const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$56 = "Retry book save";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$33, "equal", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_output, "includes", [_p$56]), false]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$23, [_p$46, _p$47]);
  const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$48 = "persisted row retains its actual Book path and success label";
  const _p$49 = () => {
    const _tmp$25 = v_rendered_text.val;
    const object_12124 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_12124, v_accepted.val]);
    const _p$50 = "persisted";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_12124, "book_learning", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: _p$50 }, { _0: "path", _1: v_path }], 2)));
    const v_output = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$25, [object_12124]);
    const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$51 = "Saved to book";
    const _p$52 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$26, "match", [v_output, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$27, [_p$51, _p$52])]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_output, "includes", [v_path]), true]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$24, [_p$48, _p$49]);
  const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$50 = "failed Book row preserves explicit retry and failure wording";
  const _p$51 = () => {
    const _tmp$26 = v_rendered_text.val;
    const object_12382 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_12382, v_accepted.val]);
    const _p$52 = "failed";
    const _tmp$27 = { _0: "status", _1: _p$52 };
    const _tmp$28 = { _0: "path", _1: v_path };
    const _p$53 = "learning_book_write_failed";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_12382, "book_learning", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$27, _tmp$28, { _0: "error", _1: _p$53 }], 3)));
    const v_output = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$26, [object_12382]);
    const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$54 = "Retry book save";
    const _p$55 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$29, "match", [v_output, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$30, [_p$54, _p$55])]);
    const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$56 = "not yet saved to the book";
    const _p$57 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$31, "match", [v_output, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$32, [_p$56, _p$57])]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_output, "includes", [v_path]), false]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$25, [_p$50, _p$51]);
  const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$52 = "historical Desk-only row retains per-item Save to book";
  const _p$53 = () => {
    const v_output = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_rendered_text.val, [v_accepted.val]);
    const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$54 = "Desk only";
    const _p$55 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$27, "match", [v_output, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$28, [_p$54, _p$55])]);
    const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$56 = "Save to book";
    const _p$57 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$29, "match", [v_output, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$30, [_p$56, _p$57])]);
    const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$58 = "Save this lesson to the book to make it portable";
    const _p$59 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$31, "match", [v_output, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$32, [_p$58, _p$59])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$26, [_p$52, _p$53]);
  v__runtime_element.val = _M0FP36vectie14moondesk_2dweb6bridge15factory_2einner((arguments$$) => {
    const _tmp$27 = v__fake_element.val;
    const _p$54 = (v_tag) => _M0FP36vectie14moondesk_2dweb6bridge4list([v_tag]);
    const instance_13040 = _M0FP36vectie14moondesk_2dweb6bridge17inherit__instance(_tmp$27, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_p$54, arguments$$));
    const _p$55 = (v_key, v_value) => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_13040, "attributes"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_key), v_value);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(instance_13040, "setAttribute", _p$55);
    const _p$56 = (v_name, v_callback) => {
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_13040, "listeners"), "set", [v_name, _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_13040, "listeners"), "get", [v_name]), () => _M0FP36vectie14moondesk_2dweb6bridge4list([]))]), _M0FP36vectie14moondesk_2dweb6bridge4list([v_callback])]))]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(instance_13040, "addEventListener", _p$56);
    const _p$57 = (v_children) => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_13040, "children", v_children);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(instance_13040, "replaceChildren", _M0FP36vectie14moondesk_2dweb6bridge8variadic(_p$57));
    const _p$58 = () => _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    _M0FP36vectie14moondesk_2dweb6bridge3put(instance_13040, "querySelector", _p$58);
    const _p$59 = () => _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(instance_13040, "querySelectorAll", _p$59);
    const _p$60 = (v_name, arg_1) => {
      const v_detail = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_13040, "listeners"), "get", [v_name]), () => _M0FP36vectie14moondesk_2dweb6bridge4list([])));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$28 = 0;
      while (true) {
        const _ = _tmp$28;
        if (_ < _bind$4) {
          const item_13653 = _bind$5[_];
          const object_13725 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
          const _p$61 = () => _M0FP36vectie14moondesk_2dweb6bridge7missing;
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_13725, "preventDefault", _p$61);
          const _p$62 = () => _M0FP36vectie14moondesk_2dweb6bridge7missing;
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_13725, "stopPropagation", _p$62);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_13725, v_detail]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(item_13653, [object_13725]);
          _tmp$28 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(instance_13040, "fire", _p$60);
    const _p$61 = (_v_tag) => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_13040, "dataset", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_13040, "style", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_13040, "attributes", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_13040, "listeners", _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []));
      const _p$62 = (v_name) => {
        const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_13040, "className"), () => {
          const _p$63 = "";
          return _p$63;
        });
        const _p$63 = " ";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$28, "split", [_p$63]), "includes", [v_name]);
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_13040, "classList", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "contains", _1: _p$62 }], 1)));
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_p$61, arguments$$);
    return instance_13040;
  }, v__fake_element.val);
  const _p$54 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_i = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS921(_cont, new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS52211_2awhile__1(v_i, _err_cont));
  });
  v_settle_learning.val = _p$54;
  const _p$55 = (v_root) => _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4list([v_root]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "children"), "flatMap", [v_all_nodes.val])])]));
  v_all_nodes.val = _p$55;
  const _p$56 = (v_root) => {
    const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_all_nodes.val, [v_root]);
    const _p$57 = (v_node) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "textContent");
    const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$27, "map", [_p$57]);
    const _p$58 = "\n";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$28, "join", [_p$58]);
  };
  const v_runtime_text = _p$56;
  const _p$57 = (arg_0, arg_1) => {
    const v_suffix = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => {
      const _p$58 = "A";
      return _p$58;
    });
    const v_generation = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => 1);
    const _tmp$27 = { _0: "active", _1: true };
    const _p$58 = "ready";
    const _tmp$28 = { _0: "phase", _1: _p$58 };
    const _tmp$29 = { _0: "generation", _1: v_generation };
    const _p$59 = `canonical-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_suffix)}-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_generation)}`;
    const _tmp$30 = { _0: "binding_key", _1: _p$59 };
    const _p$60 = `book-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_suffix)}`;
    const _tmp$31 = { _0: "workspace_id", _1: _p$60 };
    const _p$61 = `/books/${_M0FP36vectie14moondesk_2dweb6bridge4text(v_suffix)}`;
    const _tmp$32 = { _0: "book_root", _1: _p$61 };
    const _p$62 = `session-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_suffix)}`;
    const _tmp$33 = { _0: "session_id", _1: _p$62 };
    const _p$63 = `command-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_suffix)}`;
    const _tmp$34 = { _0: "original_command_id", _1: _p$63 };
    const _p$64 = `task-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_suffix)}`;
    const _tmp$35 = { _0: "task_id", _1: _p$64 };
    const _p$65 = `run-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_suffix)}`;
    const _tmp$36 = { _0: "run_id", _1: _p$65 };
    const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge6global("URLSearchParams");
    const _p$66 = `task-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_suffix)}`;
    const _tmp$38 = { _0: "work_task", _1: _p$66 };
    const _p$67 = `run-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_suffix)}`;
    const _tmp$39 = { _0: "work_run", _1: _p$67 };
    const _p$68 = `session-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_suffix)}`;
    const _tmp$40 = { _0: "session", _1: _p$68 };
    const _p$69 = `command-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_suffix)}`;
    const _tmp$41 = { _0: "command", _1: _p$69 };
    const _p$70 = `/books/${_M0FP36vectie14moondesk_2dweb6bridge4text(v_suffix)}`;
    const _tmp$42 = { _0: "book_root", _1: _p$70 };
    const _p$71 = "/project?task=one";
    const _tmp$43 = { _0: "target_query", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$37, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$38, _tmp$39, _tmp$40, _tmp$41, _tmp$42, { _0: "return_to", _1: _p$71 }], 6))]), "toString", []) };
    const _p$72 = "";
    const _tmp$44 = { _0: "command_id", _1: _p$72 };
    const _p$73 = "";
    const _tmp$45 = { _0: "path", _1: _p$73 };
    const _p$74 = "";
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$27, _tmp$28, _tmp$29, _tmp$30, _tmp$31, _tmp$32, _tmp$33, _tmp$34, _tmp$35, _tmp$36, _tmp$43, { _0: "output_hint", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$44, _tmp$45, { _0: "evidence_id", _1: _p$74 }], 3)) }], 12));
  };
  v_canonical_binding.val = _p$57;
  const _p$58 = "command-A";
  const _tmp$27 = { _0: "command_id", _1: _p$58 };
  const _p$59 = "turn-1";
  const _tmp$28 = { _0: "turn_id", _1: _p$59 };
  const _p$60 = "item-1";
  const _tmp$29 = { _0: "item_id", _1: _p$60 };
  const _p$61 = "client-1";
  const _tmp$30 = { _0: "client_turn_id", _1: _p$61 };
  const _p$62 = "The saved answer\nwith original formatting.";
  const _tmp$31 = { _0: "content", _1: _p$62 };
  const _tmp$32 = { _0: "conversation_revision", _1: 7 };
  const _p$63 = "";
  v_canonical_source.val = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$27, _tmp$28, _tmp$29, _tmp$30, _tmp$31, _tmp$32, { _0: "continuation_id", _1: _p$63 }], 7));
  const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$64 = "captured Teach uses canonical destination and real learning-only form without touching ordinary draft";
  const _p$65 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_captured_harness.val, []);
    let _tmp$34;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$34 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$34, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS923(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5438State__1(_cont_param, bindings, v_all_nodes, v_empty_journal, v_runtime_text, _cont, _err_cont));
        let _tmp$35;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$35 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$36 = _tmp$35;
        if (_tmp$36.$tag === 1) {
          const _Some = _tmp$36;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$35;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$35 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$36 = _tmp$35;
    if (_tmp$36.$tag === 1) {
      const _Some = _tmp$36;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS923(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5438State__1(_payload, bindings, v_all_nodes, v_empty_journal, v_runtime_text, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$33, [_p$64, _p$65]);
  const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$66 = "typed captured drafts survive renderer updates, Close, Escape, and source switches; Cancel clears only current source";
  const _p$67 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_captured_harness.val, []);
    let _tmp$35;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$35 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$35, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS925(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5918State__1(_cont_param, bindings, v_canonical_binding, v_canonical_source, v_empty_journal, _cont, _err_cont));
        let _tmp$36;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$36 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$37 = _tmp$36;
        if (_tmp$37.$tag === 1) {
          const _Some = _tmp$37;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$36;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$36 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$37 = _tmp$36;
    if (_tmp$37.$tag === 1) {
      const _Some = _tmp$37;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS925(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS5918State__1(_payload, bindings, v_canonical_binding, v_canonical_source, v_empty_journal, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$34, [_p$66, _p$67]);
  const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$68 = "captured saves are single-flight and an uncertain save only reconciles by explicit Reload";
  const _p$69 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_captured_harness.val, []);
    let _tmp$36;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$36 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$36, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS927(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS6398State__1(_cont_param, bindings, v_settle_learning, v_canonical_binding, v_canonical_source, v_empty_journal, v_runtime_text, _cont, _err_cont));
        let _tmp$37;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$37 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$38 = _tmp$37;
        if (_tmp$38.$tag === 1) {
          const _Some = _tmp$38;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$37;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$37 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$38 = _tmp$37;
    if (_tmp$38.$tag === 1) {
      const _Some = _tmp$38;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS927(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS6398State__1(_payload, bindings, v_settle_learning, v_canonical_binding, v_canonical_source, v_empty_journal, v_runtime_text, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$35, [_p$68, _p$69]);
  const _tmp$36 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$70 = "captured request callbacks and old DOM submits fail closed on generation, navigation, output, or exit changes";
  const _p$71 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _p$72 = "generation";
    const _p$73 = "navigation";
    const _p$74 = "output";
    const _p$75 = "exit";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$72, _p$73, _p$74, _p$75]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS929(_cont, new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS7229_2afor__1(0, bindings, v_settle_learning, v_canonical_binding, v_captured_harness, v_empty_journal, _bind$4, _bind$5, _err_cont));
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$36, [_p$70, _p$71]);
  const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$72 = "stale reads cannot overwrite a new captured workspace and back/forward cannot restore an old draft";
  const _p$73 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_captured_harness.val, []);
    let _tmp$38;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$38 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$38, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS931(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS8118State__1(_cont_param, bindings, v_canonical_binding, v_empty_journal, _cont, _err_cont));
        let _tmp$39;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$39 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$40 = _tmp$39;
        if (_tmp$40.$tag === 1) {
          const _Some = _tmp$40;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$39;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$39 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$40 = _tmp$39;
    if (_tmp$40.$tag === 1) {
      const _Some = _tmp$40;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS931(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS8118State__1(_payload, bindings, v_canonical_binding, v_empty_journal, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$37, [_p$72, _p$73]);
  const _tmp$38 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$74 = "captured signals reject stale or tampered bindings and invalid sources before requests";
  const _p$75 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_captured_harness.val, []);
    let _tmp$39;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$39 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$39, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS932(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS8728State__0(_cont_param, bindings, v_canonical_binding, v_canonical_source));
        let _tmp$40;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$40 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$41 = _tmp$40;
        if (_tmp$41.$tag === 1) {
          const _Some = _tmp$41;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$40;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$40 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$41 = _tmp$40;
    if (_tmp$41.$tag === 1) {
      const _Some = _tmp$41;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS932(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS8728State__0(_payload, bindings, v_canonical_binding, v_canonical_source));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$38, [_p$74, _p$75]);
  const _tmp$39 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$76 = "captured provenance keeps full identity and visibly truncates only the answer excerpt";
  const _p$77 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_captured_harness.val, []);
    let _tmp$40;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$40 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$40, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS934(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS8898State__1(_cont_param, bindings, v_canonical_binding, v_canonical_source, v_empty_journal, _cont, _err_cont));
        let _tmp$41;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$41 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$42 = _tmp$41;
        if (_tmp$42.$tag === 1) {
          const _Some = _tmp$42;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$41;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$41 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$42 = _tmp$41;
    if (_tmp$42.$tag === 1) {
      const _Some = _tmp$42;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS934(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS8898State__1(_payload, bindings, v_canonical_binding, v_canonical_source, v_empty_journal, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$39, [_p$76, _p$77]);
  const _tmp$40 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$78 = "persisted captured proposals reopen with existing book states and decisions use captured workspace";
  const _p$79 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_captured_harness.val, []);
    let _tmp$41;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$41 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$41, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS936(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS9358State__1(_cont_param, bindings, v_accepted, v_settle_learning, v_runtime_text, _cont, _err_cont));
        let _tmp$42;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$42 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$43 = _tmp$42;
        if (_tmp$43.$tag === 1) {
          const _Some = _tmp$43;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$42;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$42 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$43 = _tmp$42;
    if (_tmp$43.$tag === 1) {
      const _Some = _tmp$43;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS936(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS9358State__1(_payload, bindings, v_accepted, v_settle_learning, v_runtime_text, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$40, [_p$78, _p$79]);
  const _tmp$41 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$80 = "fresh runtime intentionally drops ephemeral drafts while Review reloads saved proposals";
  const _p$81 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_captured_harness.val, []);
    let _tmp$42;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$42 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$42, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS939(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS9988State__3(_cont_param, bindings, v_accepted, v_settle_learning, v_captured_harness, v_empty_journal, v_runtime_text, _cont, _err_cont));
        let _tmp$43;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$43 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$44 = _tmp$43;
        if (_tmp$44.$tag === 1) {
          const _Some = _tmp$44;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$43;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$43 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$44 = _tmp$43;
    if (_tmp$44.$tag === 1) {
      const _Some = _tmp$44;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS939(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS9988State__3(_payload, bindings, v_accepted, v_settle_learning, v_captured_harness, v_empty_journal, v_runtime_text, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$41, [_p$80, _p$81]);
  const _tmp$42 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$82 = "portable next-step guidance appears only after an accepted lesson is saved in the captured Book";
  const _p$83 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _p$84 = "proposed";
    const _p$85 = "persisted";
    const _tmp$43 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$84, _p$85, false]);
    const _p$86 = "rejected";
    const _p$87 = "persisted";
    const _tmp$44 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$86, _p$87, false]);
    const _p$88 = "accepted";
    const _p$89 = "unsupported";
    const _tmp$45 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$88, _p$89, false]);
    const _p$90 = "accepted";
    const _p$91 = "failed";
    const _tmp$46 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$90, _p$91, false]);
    const _p$92 = "accepted";
    const _tmp$47 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$92, _M0FP36vectie14moondesk_2dweb6bridge7missing, false]);
    const _p$93 = "accepted";
    const _p$94 = "persisted";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$43, _tmp$44, _tmp$45, _tmp$46, _tmp$47, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$93, _p$94, true])]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS941(_cont, new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS10969_2afor__1(0, bindings, v_accepted, v_settle_learning, v_all_nodes, v_captured_harness, v_runtime_text, _bind$4, _bind$5, _err_cont));
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$42, [_p$82, _p$83]);
  const _tmp$43 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$84 = "an uncertain save stays locked through failed Reload and retries only after an explicit reconciled submit";
  const _p$85 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_captured_harness.val, []);
    let _tmp$44;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$44 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$44, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS943(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS11758State__1(_cont_param, bindings, v_settle_learning, v_empty_journal, v_runtime_text, _cont, _err_cont));
        let _tmp$45;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$45 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$46 = _tmp$45;
        if (_tmp$46.$tag === 1) {
          const _Some = _tmp$46;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$45;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$45 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$46 = _tmp$45;
    if (_tmp$46.$tag === 1) {
      const _Some = _tmp$46;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS943(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS11758State__1(_payload, bindings, v_settle_learning, v_empty_journal, v_runtime_text, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$43, [_p$84, _p$85]);
  const _tmp$44 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$86 = "closing during a captured save preserves its binding and successful completion without reopening the panel";
  const _p$87 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_captured_harness.val, []);
    let _tmp$45;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$45 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$45, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS945(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS12688State__1(_cont_param, bindings, v_settle_learning, v_empty_journal, v_runtime_text, _cont, _err_cont));
        let _tmp$46;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$46 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$47 = _tmp$46;
        if (_tmp$47.$tag === 1) {
          const _Some = _tmp$47;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$46;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$46 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$47 = _tmp$46;
    if (_tmp$47.$tag === 1) {
      const _Some = _tmp$47;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS945(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS12688State__1(_payload, bindings, v_settle_learning, v_empty_journal, v_runtime_text, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$44, [_p$86, _p$87]);
  const _tmp$45 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$88 = "captured journal responses cannot cross destinations and malformed save acknowledgments remain uncertain";
  const _p$89 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_captured_harness.val, []);
    let _tmp$46;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$46 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$46, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS947(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS13308State__1(_cont_param, bindings, v_accepted, v_settle_learning, v_empty_journal, v_runtime_text, _cont, _err_cont));
        let _tmp$47;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$47 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$48 = _tmp$47;
        if (_tmp$48.$tag === 1) {
          const _Some = _tmp$48;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$47;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$47 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$48 = _tmp$47;
    if (_tmp$48.$tag === 1) {
      const _Some = _tmp$48;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS947(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS13308State__1(_payload, bindings, v_accepted, v_settle_learning, v_empty_journal, v_runtime_text, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$45, [_p$88, _p$89]);
  const _tmp$46 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$90 = "same-workspace proposal acknowledgments must match submitted kind, detail, source, and proposed status";
  const _p$91 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _p$92 = "Source from another saved answer";
    const _tmp$47 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "source", _1: _p$92 }], 1));
    const _p$93 = "Another proposal in the same workspace";
    const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "detail", _1: _p$93 }], 1));
    const _p$94 = "procedure";
    const _tmp$49 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "kind", _1: _p$94 }], 1));
    const _p$95 = "accepted";
    const _tmp$50 = { _0: "status", _1: _p$95 };
    const _p$96 = "persisted";
    const _tmp$51 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$50, { _0: "book_learning", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: _p$96 }], 1)) }], 2));
    const _p$97 = "   ";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$47, _tmp$48, _tmp$49, _tmp$51, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _p$97 }], 1))]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS949(_cont, new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14119_2afor__1(0, bindings, v_settle_learning, v_captured_harness, v_empty_journal, v_runtime_text, _bind$4, _bind$5, _err_cont));
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$46, [_p$90, _p$91]);
  const _tmp$47 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$92 = "same-workspace decision acknowledgments require the requested record and resulting status";
  const _p$93 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _p$94 = "accept";
    const _p$95 = "reject";
    const _p$96 = "persist";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$94, _p$95, _p$96]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS951(_cont, new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS14999_2afor__1(0, bindings, v_accepted, v_settle_learning, v_captured_harness, v_runtime_text, _bind$4, _bind$5, _err_cont));
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$47, [_p$92, _p$93]);
  const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$94 = "a matching proposal acknowledgment accepts the backend-normalized source and clears only the submitted draft";
  const _p$95 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_captured_harness.val, []);
    let _tmp$49;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$49 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$49, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS953(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS16248State__1(_cont_param, bindings, v_settle_learning, v_canonical_binding, v_canonical_source, v_empty_journal, v_runtime_text, _cont, _err_cont));
        let _tmp$50;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$50 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$51 = _tmp$50;
        if (_tmp$51.$tag === 1) {
          const _Some = _tmp$51;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$50;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$50 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$51 = _tmp$50;
    if (_tmp$51.$tag === 1) {
      const _Some = _tmp$51;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS953(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS16248State__1(_payload, bindings, v_settle_learning, v_canonical_binding, v_canonical_source, v_empty_journal, v_runtime_text, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$48, [_p$94, _p$95]);
  const _tmp$49 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$96 = "prepared specialist text or selected knowledge prevents automatic history restoration";
  const _p$97 = () => {
    const _tmp$50 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$51 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "shouldRestoreDocumentThread");
    const _p$98 = "";
    const _p$99 = "Exact specialist example";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$50, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$51, [_p$98, 0, false, _p$99, true]), false]);
    const _tmp$52 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$53 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "shouldRestoreDocumentThread");
    const _p$100 = "";
    const _p$101 = "Exact specialist example";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$52, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$53, [_p$100, 0, false, _p$101, false]), false]);
    const _tmp$54 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$55 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "shouldRestoreDocumentThread");
    const _p$102 = "";
    const _p$103 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$54, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$55, [_p$102, 0, false, _p$103, true]), false]);
    const _tmp$56 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$57 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "shouldRestoreDocumentThread");
    const _p$104 = "";
    const _p$105 = "Exact specialist example";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$56, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$57, [_p$104, 0, false, _p$105, true]), false]);
    const _tmp$58 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$59 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "shouldRestoreDocumentThread");
    const _p$106 = "";
    const _p$107 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$58, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$59, [_p$106, 0, false, _p$107, false]), true]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$49, [_p$96, _p$97]);
  const _tmp$50 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$98 = "automatic restore carries saved positions and releases rejected transitions without changing the panel";
  const _p$99 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_captured_harness.val, []);
    let _tmp$51;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$51 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$51, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS954(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS16888State__0(_cont_param, bindings));
        let _tmp$52;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$52 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$53 = _tmp$52;
        if (_tmp$53.$tag === 1) {
          const _Some = _tmp$53;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$52;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$52 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$53 = _tmp$52;
    if (_tmp$53.$tag === 1) {
      const _Some = _tmp$53;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initializeN16_2aasync__driverS954(new _M0DTP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs81_24vectie_2fmoondesk_2dweb_2fworkspace__features__runtime__test__mjs_2einitializeL5StateS16888State__0(_payload, bindings));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$50, [_p$98, _p$99]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moondesk_2dweb39workspace__features__runtime__test__mjs10initialize({meta: import.meta, "instantiate": deskImport0["instantiate"], "assert": deskImport1["default"], "test": deskImport2["default"], "boundedText": deskImport3["boundedText"], "changeCategory": deskImport3["changeCategory"], "chatProjectionFingerprint": deskImport3["chatProjectionFingerprint"], "historyChanges": deskImport3["historyChanges"], "learningProposalCounts": deskImport3["learningProposalCounts"], "learningBookState": deskImport3["learningBookState"], "learningRequestMatches": deskImport3["learningRequestMatches"], "learningProposalTransition": deskImport3["learningProposalTransition"], "mergeFollowupQueues": deskImport3["mergeFollowupQueues"], "modeLabel": deskImport3["modeLabel"], "officeReviewChanges": deskImport3["officeReviewChanges"], "reviewPackageFromState": deskImport3["reviewPackageFromState"], "reviewPackageHtml": deskImport3["reviewPackageHtml"], "reviewRoomProjection": deskImport3["reviewRoomProjection"], "typedLocationLabel": deskImport3["typedLocationLabel"], "shouldAutoSendFollowup": deskImport3["shouldAutoSendFollowup"], "shouldRestoreDocumentThread": deskImport3["shouldRestoreDocumentThread"], "sourceSubscriptionCounts": deskImport3["sourceSubscriptionCounts"], "sourceSubscriptionTransition": deskImport3["sourceSubscriptionTransition"], "taskRecipeMissingFields": deskImport3["taskRecipeMissingFields"], "readFile": deskImport4["readFile"]});
