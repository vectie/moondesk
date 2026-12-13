// Generated from ui/desk-web/moonsuite_i18n_test_mjs/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "./test-realms.mjs"
import * as deskImport1 from "node:assert/strict"
import * as deskImport2 from "node:fs"
import * as deskImport3 from "node:test"
import * as deskImport4 from "node:vm"
import * as deskImport5 from "jsdom"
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
function _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS2698State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS2698State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS2698State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS2698State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS2698State__2(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS2698State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS3308State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS3308State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS3309_2afor__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS3309_2afor__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS3308State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS3308State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS3618State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS3618State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS3618State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS3618State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS4058State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS4058State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS4058State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS4058State__1.prototype.$tag = 1;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS4498State__0(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS4498State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS4498State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS4498State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS2088State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS2088State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS2238State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS2238State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS2388State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS2388State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS2538State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS2538State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS3158State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS3158State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS3908State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS3908State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS4348State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS4348State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS4828State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS4828State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS4988State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS4988State__0.prototype.$tag = 0;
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
function _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS812(_state) {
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
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS812(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_cont_param));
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
    return _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS812(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS831(_state) {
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
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS831(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_cont_param));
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
    return _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS831(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_err));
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
function _M0FP36vectie14moondesk_2dweb6bridge7resolve(item, _cont, _err_cont) {
  return _M0FP36vectie14moondesk_2dweb6bridge4wait(() => item, _cont, _err_cont);
}
function _M0FP36vectie14moondesk_2dweb6bridge13checked__call(target, key, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge4call(target, key, args));
}
function _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(target, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge9construct(target, args));
}
function _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS879(_state) {
  const _State_0 = _state;
  const v_dom = _State_0._1;
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(v_dom));
}
function _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS880(_state) {
  const _State_0 = _state;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  const group_4805 = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window");
  const v_document = _M0FP36vectie14moondesk_2dweb6bridge3get(group_4805, "document");
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$2 = "strong";
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$2]);
  let _tmp$3;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$3 = _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$3, "textContent");
  const _p$3 = "新建对话";
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "equal", [_tmp$4, _p$3]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$4 = "span";
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$4]);
  let _tmp$6;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$6 = _ok._0;
  } else {
    return _bind$5;
  }
  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$6, "textContent");
  const _p$5 = "Review";
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "equal", [_tmp$7, _p$5]);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
  const _p$6 = "h1";
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelectorAll", [_p$6]);
  let _tmp$10;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _tmp$10 = _ok._0;
  } else {
    return _bind$7;
  }
  const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "from", [_tmp$10])]));
  const _p$7 = (v_node) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "textContent");
  const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$11, "map", [_p$7]);
  let _tmp$12;
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _tmp$12 = _ok._0;
  } else {
    return _bind$8;
  }
  const _tmp$13 = _tmp$12;
  const _p$8 = "请求已保存";
  const _p$9 = "New chat";
  const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "deepEqual", [_tmp$13, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$8, _p$9])]);
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _ok._0;
  } else {
    return _bind$9;
  }
  const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window"), "close", []);
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _ok._0;
  } else {
    return _bind$10;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS881(_state) {
  const _State_0 = _state;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  const outcome = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window"), "document");
    const _p$2 = "h2";
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "querySelectorAll", [_p$2])])]));
    const _p$3 = (v_node) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "textContent");
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "map", [_p$3]);
    const _p$4 = "新任务";
    const _p$5 = "New task";
    const _p$6 = "文档";
    const _p$7 = "Document";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "deepEqual", [_tmp$6, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$4, _p$5, _p$6, _p$7])]);
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window"), "document");
    const _p$8 = "span";
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "querySelector", [_p$8]), "textContent");
    const _p$9 = "Skills";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "equal", [_tmp$9, _p$9]);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window"), "document");
    const _p$10 = "button";
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "querySelector", [_p$10]);
    const _p$11 = "aria-label";
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "getAttribute", [_p$11]);
    const _p$12 = "移除附件 Skills";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "equal", [_tmp$13, _p$12]);
    return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
  });
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window"), "close", []);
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
function _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS882(_state) {
  const _State_0 = _state;
  const v_chinese_catalog = _State_0._2;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  const group_6810 = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window");
  const v_document = _M0FP36vectie14moondesk_2dweb6bridge3get(group_6810, "document");
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$2 = "[data-i18n-scope=\"interface\"]";
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$2]);
  let _tmp$3;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$3 = _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$3, "textContent");
  const _p$3 = "未选择知识库";
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "equal", [_tmp$4, _p$3]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$4 = "[data-i18n-scope=\"content\"]";
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$4]);
  let _tmp$6;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$6 = _ok._0;
  } else {
    return _bind$5;
  }
  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$6, "textContent");
  const _p$5 = "Review";
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "equal", [_tmp$7, _p$5]);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$6 = "h3";
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$6]);
  let _tmp$9;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _tmp$9 = _ok._0;
  } else {
    return _bind$7;
  }
  const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$9, "textContent");
  const _p$7 = "preferences.heading";
  const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "equal", [_tmp$10, _M0FP36vectie14moondesk_2dweb6bridge3get(v_chinese_catalog, _M0FP36vectie14moondesk_2dweb6bridge4text(_p$7))]);
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _ok._0;
  } else {
    return _bind$8;
  }
  const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$8 = "select";
  const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$8]);
  let _tmp$12;
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _tmp$12 = _ok._0;
  } else {
    return _bind$9;
  }
  const _tmp$13 = _tmp$12;
  const _p$9 = "aria-label";
  const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$13, "getAttribute", [_p$9]);
  let _tmp$14;
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _tmp$14 = _ok._0;
  } else {
    return _bind$10;
  }
  const _tmp$15 = _tmp$14;
  const _p$10 = "偏好类型";
  const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$11, "equal", [_tmp$15, _p$10]);
  if (_bind$11.$tag === 1) {
    const _ok = _bind$11;
    _ok._0;
  } else {
    return _bind$11;
  }
  const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$11 = "select";
  const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$11]);
  let _tmp$17;
  if (_bind$12.$tag === 1) {
    const _ok = _bind$12;
    _tmp$17 = _ok._0;
  } else {
    return _bind$12;
  }
  const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$17, "value");
  const _p$12 = "name";
  const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$16, "equal", [_tmp$18, _p$12]);
  if (_bind$13.$tag === 1) {
    const _ok = _bind$13;
    _ok._0;
  } else {
    return _bind$13;
  }
  const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$13 = "textarea";
  const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$13]);
  let _tmp$20;
  if (_bind$14.$tag === 1) {
    const _ok = _bind$14;
    _tmp$20 = _ok._0;
  } else {
    return _bind$14;
  }
  const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$20, "value");
  const _p$14 = "Results";
  const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$19, "equal", [_tmp$21, _p$14]);
  if (_bind$15.$tag === 1) {
    const _ok = _bind$15;
    _ok._0;
  } else {
    return _bind$15;
  }
  const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$15 = "[role=\"status\"]";
  const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$15]);
  let _tmp$23;
  if (_bind$16.$tag === 1) {
    const _ok = _bind$16;
    _tmp$23 = _ok._0;
  } else {
    return _bind$16;
  }
  const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$23, "textContent");
  const _p$16 = "正在加载偏好设置…";
  const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$22, "equal", [_tmp$24, _p$16]);
  if (_bind$17.$tag === 1) {
    const _ok = _bind$17;
    _ok._0;
  } else {
    return _bind$17;
  }
  const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$17 = "#refresh";
  const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$17]);
  let _tmp$26;
  if (_bind$18.$tag === 1) {
    const _ok = _bind$18;
    _tmp$26 = _ok._0;
  } else {
    return _bind$18;
  }
  const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$26, "textContent");
  const _p$18 = "正在刷新 8 项";
  const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$25, "equal", [_tmp$27, _p$18]);
  if (_bind$19.$tag === 1) {
    const _ok = _bind$19;
    _ok._0;
  } else {
    return _bind$19;
  }
  const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$19 = "#package";
  const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$19]);
  let _tmp$29;
  if (_bind$20.$tag === 1) {
    const _ok = _bind$20;
    _tmp$29 = _ok._0;
  } else {
    return _bind$20;
  }
  const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$29, "textContent");
  const _p$20 = "正在检查文件包内容…";
  const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$28, "equal", [_tmp$30, _p$20]);
  if (_bind$21.$tag === 1) {
    const _ok = _bind$21;
    _ok._0;
  } else {
    return _bind$21;
  }
  const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window"), "close", []);
  if (_bind$22.$tag === 1) {
    const _ok = _bind$22;
    _ok._0;
  } else {
    return _bind$22;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS883(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_button = _State_0._4;
        const v_document = _State_0._3;
        const v_dom = _State_0._2;
        const bindings = _State_0._1;
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_button, "dataset"), "tooltip");
        const _p$2 = "最近任务";
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$4, _p$2]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_document, "body"), "style"), "fontFamily");
        const _p$3 = "";
        const _p$4 = "locale must not override the shared font";
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "equal", [_tmp$6, _p$3, _p$4]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_dom, "window"), "close", []);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._7;
        const _cont = _State_1._6;
        const v_input = _State_1._5;
        const v_button$2 = _State_1._4;
        const v_document$2 = _State_1._3;
        const v_dom$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_button$2, "textContent");
        const _p$5 = "开始任务";
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "equal", [_tmp$8, _p$5]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _p$6 = "aria-label";
        const _p$7 = "title";
        const _p$8 = "data-tooltip";
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$6, _p$7, _p$8]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$9 = 0;
        while (true) {
          const _ = _tmp$9;
          if (_ < _bind$8) {
            const item_8310 = _bind$9[_];
            const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
            const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_button$2, "getAttribute", [item_8310]);
            let _tmp$11;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _tmp$11 = _ok._0;
            } else {
              return _bind$10;
            }
            const _tmp$12 = _tmp$11;
            const _p$9 = "开始任务";
            const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "equal", [_tmp$12, _p$9]);
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _ok._0;
            } else {
              return _bind$11;
            }
            _tmp$9 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_input, "placeholder");
        const _p$9 = "描述想要的成果、修改或问题…";
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "equal", [_tmp$11, _p$9]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _p$10 = "data-tooltip";
        const _p$11 = "Recent tasks";
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_button$2, "setAttribute", [_p$10, _p$11]);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
        const _p$12 = (v_resolve) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("setTimeout"), [v_resolve, 0]);
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$12, [_p$12]);
        let _tmp$13;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$13 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$13, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$14 = _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS883(new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS2698State__0(_cont_param, bindings$2, v_dom$2, v_document$2, v_button$2));
            let _tmp$14;
            if (_bind$14.$tag === 1) {
              const _ok = _bind$14;
              _tmp$14 = _ok._0;
            } else {
              const _err$2 = _bind$14;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$15 = _tmp$14;
            if (_tmp$15.$tag === 1) {
              const _Some = _tmp$15;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$14;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$14 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$15 = _tmp$14;
        if (_tmp$15.$tag === 1) {
          const _Some = _tmp$15;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS2698State__0(_payload, bindings$2, v_dom$2, v_document$2, v_button$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._3;
        const _cont$2 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _cont_param = _State_2._0;
        const group_7770 = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window");
        const v_document$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(group_7770, "document");
        const _p$13 = "button";
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document$3, "createElement", [_p$13]);
        let v_button$3;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          v_button$3 = _ok._0;
        } else {
          return _bind$14;
        }
        const _p$14 = "Start a task";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_button$3, "textContent", _p$14);
        const _p$15 = "aria-label";
        const _p$16 = "title";
        const _p$17 = "data-tooltip";
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$15, _p$16, _p$17]));
        const _bind$16 = _bind$15.len;
        const _bind$17 = _bind$15.buf;
        let _tmp$16 = 0;
        while (true) {
          const _ = _tmp$16;
          if (_ < _bind$16) {
            const item_7889 = _bind$17[_];
            const _p$18 = "Start a task";
            const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_button$3, "setAttribute", [item_7889, _p$18]);
            if (_bind$18.$tag === 1) {
              const _ok = _bind$18;
              _ok._0;
            } else {
              return _bind$18;
            }
            _tmp$16 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$18 = "main";
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document$3, "querySelector", [_p$18]);
        let _tmp$17;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$17 = _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$17, "append", [v_button$3]);
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        const _p$19 = "textarea";
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document$3, "createElement", [_p$19]);
        let v_input$2;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          v_input$2 = _ok._0;
        } else {
          return _bind$20;
        }
        const _p$20 = "Describe a result, a change, or a question…";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_input$2, "placeholder", _p$20);
        const _p$21 = "main";
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document$3, "querySelector", [_p$21]);
        let _tmp$18;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$18 = _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$18, "append", [v_input$2]);
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _ok._0;
        } else {
          return _bind$22;
        }
        const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
        const _p$22 = (v_resolve) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("setTimeout"), [v_resolve, 0]);
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$19, [_p$22]);
        let _tmp$20;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$20 = _ok._0;
        } else {
          return _bind$23;
        }
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$20, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$25 = _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS883(new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS2698State__1(_cont_param$2, bindings$3, _cont_param, v_document$3, v_button$3, v_input$2, _cont$2, _err_cont$2));
            let _tmp$21;
            if (_bind$25.$tag === 1) {
              const _ok = _bind$25;
              _tmp$21 = _ok._0;
            } else {
              const _err$2 = _bind$25;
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
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$21 = _ok._0;
        } else {
          return _bind$24;
        }
        const _tmp$22 = _tmp$21;
        if (_tmp$22.$tag === 1) {
          const _Some = _tmp$22;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS2698State__1(_payload, bindings$3, _cont_param, v_document$3, v_button$3, v_input$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS884(_state) {
  const _State_0 = _state;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  const group_9309 = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window");
  const v_document = _M0FP36vectie14moondesk_2dweb6bridge3get(group_9309, "document");
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$2 = "[data-i18n-scope] span";
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$2]);
  let _tmp$3;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$3 = _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$3, "outerHTML");
  const _p$3 = "<span title=\"Results\" aria-label=\"Ready\">Review</span>";
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "equal", [_tmp$4, _p$3]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$4 = "pre";
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$4]);
  let _tmp$6;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$6 = _ok._0;
  } else {
    return _bind$5;
  }
  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$6, "textContent");
  const _p$5 = "Results";
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "equal", [_tmp$7, _p$5]);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$6 = "pre span";
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$6]);
  let _tmp$9;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _tmp$9 = _ok._0;
  } else {
    return _bind$7;
  }
  const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$9, "title");
  const _p$7 = "Ready";
  const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "equal", [_tmp$10, _p$7]);
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _ok._0;
  } else {
    return _bind$8;
  }
  const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$8 = "textarea";
  const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$8]);
  let _tmp$12;
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _tmp$12 = _ok._0;
  } else {
    return _bind$9;
  }
  const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$12, "value");
  const _p$9 = "Review";
  const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$11, "equal", [_tmp$13, _p$9]);
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _ok._0;
  } else {
    return _bind$10;
  }
  const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$10 = "[contenteditable]";
  const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$10]);
  let _tmp$15;
  if (_bind$11.$tag === 1) {
    const _ok = _bind$11;
    _tmp$15 = _ok._0;
  } else {
    return _bind$11;
  }
  const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$15, "textContent");
  const _p$11 = "Results";
  const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$14, "equal", [_tmp$16, _p$11]);
  if (_bind$12.$tag === 1) {
    const _ok = _bind$12;
    _ok._0;
  } else {
    return _bind$12;
  }
  const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$12 = ".work-book-option";
  const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$12]);
  let _tmp$18;
  if (_bind$13.$tag === 1) {
    const _ok = _bind$13;
    _tmp$18 = _ok._0;
  } else {
    return _bind$13;
  }
  const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$18, "textContent");
  const _p$13 = "Review";
  const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$17, "equal", [_tmp$19, _p$13]);
  if (_bind$14.$tag === 1) {
    const _ok = _bind$14;
    _ok._0;
  } else {
    return _bind$14;
  }
  const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$14 = "p";
  const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$14]);
  let _tmp$21;
  if (_bind$15.$tag === 1) {
    const _ok = _bind$15;
    _tmp$21 = _ok._0;
  } else {
    return _bind$15;
  }
  const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$21, "textContent");
  const _p$15 = "2 个可用 · 2 个已安装";
  const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$20, "equal", [_tmp$22, _p$15]);
  if (_bind$16.$tag === 1) {
    const _ok = _bind$16;
    _ok._0;
  } else {
    return _bind$16;
  }
  const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$16 = "button[aria-label]";
  const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$16]);
  let _tmp$24;
  if (_bind$17.$tag === 1) {
    const _ok = _bind$17;
    _tmp$24 = _ok._0;
  } else {
    return _bind$17;
  }
  const _tmp$25 = _tmp$24;
  const _p$17 = "aria-label";
  const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$25, "getAttribute", [_p$17]);
  let _tmp$26;
  if (_bind$18.$tag === 1) {
    const _ok = _bind$18;
    _tmp$26 = _ok._0;
  } else {
    return _bind$18;
  }
  const _tmp$27 = _tmp$26;
  const _p$18 = "Review 的详情：可用";
  const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$23, "equal", [_tmp$27, _p$18]);
  if (_bind$19.$tag === 1) {
    const _ok = _bind$19;
    _ok._0;
  } else {
    return _bind$19;
  }
  const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window"), "close", []);
  if (_bind$20.$tag === 1) {
    const _ok = _bind$20;
    _ok._0;
  } else {
    return _bind$20;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS885(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._6;
        const _bind$3 = _$42$for_1._5;
        const _bind$4 = _$42$for_1._4;
        const v_fixture = _$42$for_1._3;
        const v_localized_d_o_m = _$42$for_1._2;
        const bindings = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$4) {
          const item_10882 = _bind$3[_];
          const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_localized_d_o_m.val, [v_fixture, item_10882]);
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
              const _bind$7 = _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS885(_cont, new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS3308State__2(_cont_param, bindings, v_localized_d_o_m, v_fixture, item_10882, _, _bind$4, _bind$3, _err_cont));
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
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS3308State__2(_payload, bindings, v_localized_d_o_m, v_fixture, item_10882, _, _bind$4, _bind$3, _err_cont);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS3308State__0(undefined);
          continue _L;
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._8;
        const _bind$5 = _State_2._7;
        const _bind$6 = _State_2._6;
        const _$2 = _State_2._5;
        const v_locale = _State_2._4;
        const v_fixture$2 = _State_2._3;
        const v_localized_d_o_m$2 = _State_2._2;
        const bindings$2 = _State_2._1;
        const _cont_param = _State_2._0;
        const group_10990 = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window");
        const v_document = _M0FP36vectie14moondesk_2dweb6bridge3get(group_10990, "document");
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _p$2 = "[data-i18n=\"desk.section_inbox\"]";
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$2]);
        let _tmp$4;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$4 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$4, "textContent");
        let _tmp$6;
        const _p$3 = "zh-Hans";
        const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_locale, _p$3);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$4)) {
          const _p$5 = "收件箱";
          _tmp$6 = _p$5;
        } else {
          const _p$5 = "Inbox";
          _tmp$6 = _p$5;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$5, _tmp$6]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _p$5 = "[data-i18n=\"desk.section_review_queue\"]";
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$5]);
        let _tmp$8;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$8 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$8, "textContent");
        let _tmp$10;
        const _p$6 = "zh-Hans";
        const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_locale, _p$6);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
          const _p$8 = "审阅队列";
          _tmp$10 = _p$8;
        } else {
          const _p$8 = "Review Queue";
          _tmp$10 = _p$8;
        }
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "equal", [_tmp$9, _tmp$10]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _p$8 = "[data-path=\"inbox\"]";
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$8]);
        let _tmp$12;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$12 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$12, "title");
        const _p$9 = "inbox";
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$11, "equal", [_tmp$13, _p$9]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _p$10 = "[data-path=\"Skills\"]";
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$10]);
        let _tmp$15;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$15 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$15, "title");
        const _p$11 = "Skills";
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$14, "equal", [_tmp$16, _p$11]);
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _p$12 = "[data-path=\"Skills\"] strong";
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$12]);
        let _tmp$18;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$18 = _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$18, "textContent");
        const _p$13 = "Skills";
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$17, "equal", [_tmp$19, _p$13]);
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _ok._0;
        } else {
          return _bind$16;
        }
        const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _p$14 = ".folder-label:not([data-i18n])";
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$14]);
        let _tmp$21;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$21 = _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$21, "textContent");
        const _p$15 = "Tools";
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$20, "equal", [_tmp$22, _p$15]);
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _p$16 = "h3";
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$16]);
        let _tmp$24;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$24 = _ok._0;
        } else {
          return _bind$19;
        }
        const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$24, "textContent");
        const _p$17 = "Inbox";
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$23, "equal", [_tmp$25, _p$17]);
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _ok._0;
        } else {
          return _bind$20;
        }
        const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _p$18 = "input";
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$18]);
        let _tmp$27;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$27 = _ok._0;
        } else {
          return _bind$21;
        }
        const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$27, "value");
        const _p$19 = "Review Queue";
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$26, "equal", [_tmp$28, _p$19]);
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _ok._0;
        } else {
          return _bind$22;
        }
        const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _p$20 = "input";
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$20]);
        let _tmp$30;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$30 = _ok._0;
        } else {
          return _bind$23;
        }
        const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$30, "placeholder");
        const _p$21 = "Review Queue";
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$29, "equal", [_tmp$31, _p$21]);
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window"), "close", []);
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _ok._0;
        } else {
          return _bind$25;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS3309_2afor__1(_$2 + 1 | 0, bindings$2, v_localized_d_o_m$2, v_fixture$2, _bind$6, _bind$5, _err_cont$2);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS886(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_button = _State_0._3;
      const v_dom = _State_0._2;
      const bindings = _State_0._1;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$2 = "aria-label";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_button, "getAttribute", [_p$2]);
      let _tmp$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$4 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$5 = _tmp$4;
      const _p$3 = "最近任务";
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$5, _p$3]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_dom, "window"), "close", []);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._3;
      const _cont = _State_1._2;
      const bindings = _State_1._1;
      const _cont_param = _State_1._0;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window"), "document");
      const _p$2 = "button";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "querySelector", [_p$2]);
      let v_button;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        v_button = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$3 = "aria-label";
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_button, "getAttribute", [_p$3]);
      let _tmp$5;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$5 = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$6 = _tmp$5;
      const _p$4 = "成果";
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "equal", [_tmp$6, _p$4]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_button, "dataset"), "tooltip");
      const _p$5 = "成果";
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "equal", [_tmp$8, _p$5]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$6 = "svg";
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_button, "querySelector", [_p$6]);
      let _tmp$10;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$10 = _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "ok", [_tmp$10]);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _p$7 = "data-i18n-aria-label";
      const _p$8 = "shell.recent_tasks";
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_button, "setAttribute", [_p$7, _p$8]);
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
      const _p$9 = (v_resolve) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("setTimeout"), [v_resolve, 0]);
      const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$11, [_p$9]);
      let _tmp$12;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$12 = _ok._0;
      } else {
        return _bind$10;
      }
      const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$12, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$12 = _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS886(new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS3618State__0(_cont_param$2, bindings, _cont_param, v_button));
          let _tmp$13;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _tmp$13 = _ok._0;
          } else {
            const _err$2 = _bind$12;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$14 = _tmp$13;
          if (_tmp$14.$tag === 1) {
            const _Some = _tmp$14;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$13;
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _tmp$13 = _ok._0;
      } else {
        return _bind$11;
      }
      const _tmp$14 = _tmp$13;
      if (_tmp$14.$tag === 1) {
        const _Some = _tmp$14;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS3618State__0(_payload, bindings, _cont_param, v_button);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS887(_state) {
  const _State_0 = _state;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window"), "document");
  const _p$2 = "select";
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "querySelector", [_p$2]);
  let v_select;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    v_select = _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_select, "value");
  const _p$3 = "high";
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$4, _p$3]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_select, "options")])]));
  const _p$4 = (v_option) => _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_option, "value"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_option, "textContent")]);
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "map", [_p$4]);
  let _tmp$7;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$7 = _ok._0;
  } else {
    return _bind$5;
  }
  const _tmp$8 = _tmp$7;
  const _p$5 = "low";
  const _p$6 = "低";
  const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$5, _p$6]);
  const _p$7 = "high";
  const _p$8 = "高";
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "deepEqual", [_tmp$8, _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$9, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$7, _p$8])])]);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window"), "close", []);
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _ok._0;
  } else {
    return _bind$7;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS888(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_document = _State_0._3;
      const v_dom = _State_0._2;
      const bindings = _State_0._1;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$2 = "#moonsuite-language";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelectorAll", [_p$2]);
      let _tmp$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$4 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$4, "length"), 1]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$3 = ".work-tools-options select";
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$3]);
      let _tmp$6;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$6 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$6, "value");
      const _p$4 = "zh-Hans";
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "equal", [_tmp$7, _p$4]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_dom, "window"), "close", []);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._3;
      const _cont = _State_1._2;
      const bindings = _State_1._1;
      const _cont_param = _State_1._0;
      const group_13180 = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window");
      const v_document = _M0FP36vectie14moondesk_2dweb6bridge3get(group_13180, "document");
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$2 = ".work-tools-options #moonsuite-language";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$2]);
      let _tmp$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$4 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "ok", [_tmp$4]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _p$3 = "header";
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$3]);
      let _tmp$5;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$5 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$6 = _tmp$5;
      const _p$4 = "<div class=\"work-tools-options\"></div>";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$6, "innerHTML", _p$4);
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
      const _p$5 = (v_resolve) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("setTimeout"), [v_resolve, 0]);
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$7, [_p$5]);
      let _tmp$8;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$8 = _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$8, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$8 = _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS888(new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS4058State__0(_cont_param$2, bindings, _cont_param, v_document));
          let _tmp$9;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$9 = _ok._0;
          } else {
            const _err$2 = _bind$8;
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
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$9 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$10 = _tmp$9;
      if (_tmp$10.$tag === 1) {
        const _Some = _tmp$10;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS4058State__0(_payload, bindings, _cont_param, v_document);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS889(_state) {
  const _State_0 = _state;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window"), "document");
  const _p$2 = "p";
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "querySelector", [_p$2]);
  let _tmp$4;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$4 = _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$4, "textContent");
  const _p$3 = "运行控制暂不可用";
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "equal", [_tmp$5, _p$3]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window"), "document");
  const _p$4 = "button";
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "querySelector", [_p$4]);
  let _tmp$8;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$8 = _ok._0;
  } else {
    return _bind$5;
  }
  const _tmp$9 = _tmp$8;
  const _p$5 = "aria-label";
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "getAttribute", [_p$5]);
  let _tmp$10;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _tmp$10 = _ok._0;
  } else {
    return _bind$6;
  }
  const _tmp$11 = _tmp$10;
  const _p$6 = "Action";
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "equal", [_tmp$11, _p$6]);
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _ok._0;
  } else {
    return _bind$7;
  }
  const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window"), "MoonSuiteI18n");
  const _p$7 = "Open an unrecognized feature";
  const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$13, "text", [_p$7]);
  let _tmp$14;
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _tmp$14 = _ok._0;
  } else {
    return _bind$8;
  }
  const _tmp$15 = _tmp$14;
  const _p$8 = "Open an unrecognized feature";
  const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$12, "equal", [_tmp$15, _p$8]);
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _ok._0;
  } else {
    return _bind$9;
  }
  const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window"), "close", []);
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _ok._0;
  } else {
    return _bind$10;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS890(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_passes = _State_0._6;
      const v_check = _State_0._5;
      const v_cursor = _State_0._4;
      const v_dom = _State_0._3;
      const v_observer = _State_0._2;
      const bindings = _State_0._1;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_cursor, "textContent");
      const _p$2 = "第 1 行，第 1 列";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$4, _p$2]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_check, "textContent");
      const _p$3 = "检查工作区";
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "equal", [_tmp$6, _p$3]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_passes.val, 4, "<");
      const _p$5 = `editor observers did not settle: ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_passes.val)}`;
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "ok", [_p$4, _p$5]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_observer.val, "disconnect", []);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_dom, "window"), "close", []);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._4;
      const _cont = _State_1._3;
      const v_observer = _State_1._2;
      const bindings = _State_1._1;
      const _cont_param = _State_1._0;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window");
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "instantiate");
      const _p$2 = "./ui-locale.js";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$4, [_p$2, _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window")]);
      let _tmp$5;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$5 = _ok._0;
      } else {
        return _bind$3;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "setUiText", _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$5, "setUiText"));
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window"), "document");
      const _p$3 = "#cursor";
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "querySelector", [_p$3]);
      let v_cursor;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        v_cursor = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window"), "document");
      const _p$4 = "#check";
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "querySelector", [_p$4]);
      let v_check;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        v_check = _ok._0;
      } else {
        return _bind$5;
      }
      const v_passes = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window"), "MutationObserver");
      const _p$5 = () => {
        v_passes.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_passes.val, 1);
        const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_passes.val, 20, ">");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$6)) {
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_observer.val, "disconnect", []);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        }
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window");
        const _p$7 = "Ln 1, Col 1";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "setUiText", [v_cursor, _p$7]);
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window");
        const _p$8 = "Check workspace";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "setUiText", [v_check, _p$8]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$8, [_p$5]);
      let _tmp$9;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$9 = _ok._0;
      } else {
        return _bind$6;
      }
      v_observer.val = _tmp$9;
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_observer.val, "observe", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window"), "document"), "body"), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "childList", _1: true }, { _0: "subtree", _1: true }], 2))]);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window");
      const _p$6 = "Ln 1, Col 1";
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "setUiText", [v_cursor, _p$6]);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
      const _p$7 = (v_resolve) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("setTimeout"), [v_resolve, 0]);
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$11, [_p$7]);
      let _tmp$12;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$12 = _ok._0;
      } else {
        return _bind$9;
      }
      const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$12, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$11 = _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS890(new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS4498State__0(_cont_param$2, bindings, v_observer, _cont_param, v_cursor, v_check, v_passes));
          let _tmp$13;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _tmp$13 = _ok._0;
          } else {
            const _err$2 = _bind$11;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$14 = _tmp$13;
          if (_tmp$14.$tag === 1) {
            const _Some = _tmp$14;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$13;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$13 = _ok._0;
      } else {
        return _bind$10;
      }
      const _tmp$14 = _tmp$13;
      if (_tmp$14.$tag === 1) {
        const _Some = _tmp$14;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS4498State__0(_payload, bindings, v_observer, _cont_param, v_cursor, v_check, v_passes);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS891(_state) {
  const _State_0 = _state;
  const v_runtime = _State_0._2;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  const group_15605 = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window");
  const v_document = _M0FP36vectie14moondesk_2dweb6bridge3get(group_15605, "document");
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$2 = "button";
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$2]);
  let _tmp$3;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$3 = _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$3, "textContent");
  const _p$3 = "Start a task";
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "equal", [_tmp$4, _p$3]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_document, "documentElement"), "lang");
  const _p$4 = "en-US";
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "equal", [_tmp$6, _p$4]);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_runtime.val, []);
  let v_context;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    v_context = _ok._0;
  } else {
    return _bind$6;
  }
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_context, "URL", _M0FP36vectie14moondesk_2dweb6bridge6global("URL"));
  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "location");
  const _p$5 = "http://localhost/?workspace=coding&locale=zh-Hans";
  _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$7, "href", _p$5);
  const v_replaced = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_reloaded = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
  const _tmp$8 = { _0: "state", _1: _M0FP36vectie14moondesk_2dweb6bridge11null__value };
  const _p$6 = (_v__state, _v__title, v_url) => {
    v_replaced.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [v_url]);
    v_replaced.val;
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_context, "history", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, { _0: "replaceState", _1: _p$6 }], 2)));
  const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "location");
  const _p$7 = () => {
    v_reloaded.val = true;
    v_reloaded.val;
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$9, "reload", _p$7);
  const _p$8 = "en-US";
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_context, "storeLocale", [_p$8]);
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _ok._0;
  } else {
    return _bind$7;
  }
  const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$11 = v_replaced.val;
  const _p$9 = "http://localhost/?workspace=coding";
  const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "equal", [_tmp$11, _p$9]);
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _ok._0;
  } else {
    return _bind$8;
  }
  const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "window"), "name");
  const _p$10 = "moonsuite-locale:en-US";
  const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$12, "equal", [_tmp$13, _p$10]);
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _ok._0;
  } else {
    return _bind$9;
  }
  const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "ok", [v_reloaded.val]);
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _ok._0;
  } else {
    return _bind$10;
  }
  const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window"), "close", []);
  if (_bind$11.$tag === 1) {
    const _ok = _bind$11;
    _ok._0;
  } else {
    return _bind$11;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS892(_state) {
  const _State_0 = _state;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  const group_22313 = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window");
  const v_document = _M0FP36vectie14moondesk_2dweb6bridge3get(group_22313, "document");
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$2 = "span";
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$2]);
  let _tmp$3;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$3 = _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$3, "textContent");
  const _p$3 = "你";
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "equal", [_tmp$4, _p$3]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$4 = "p";
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$4]);
  let _tmp$6;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$6 = _ok._0;
  } else {
    return _bind$5;
  }
  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$6, "textContent");
  const _p$5 = "You";
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "equal", [_tmp$7, _p$5]);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$6 = "button";
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$6]);
  let _tmp$9;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _tmp$9 = _ok._0;
  } else {
    return _bind$7;
  }
  const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$9, "title");
  const _p$7 = "复制回答为 Markdown";
  const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "equal", [_tmp$10, _p$7]);
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _ok._0;
  } else {
    return _bind$8;
  }
  const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$8 = "button";
  const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$8]);
  let _tmp$12;
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _tmp$12 = _ok._0;
  } else {
    return _bind$9;
  }
  const _tmp$13 = _tmp$12;
  const _p$9 = "aria-label";
  const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$13, "getAttribute", [_p$9]);
  let _tmp$14;
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _tmp$14 = _ok._0;
  } else {
    return _bind$10;
  }
  const _tmp$15 = _tmp$14;
  const _p$10 = "固定到综合整理";
  const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$11, "equal", [_tmp$15, _p$10]);
  if (_bind$11.$tag === 1) {
    const _ok = _bind$11;
    _ok._0;
  } else {
    return _bind$11;
  }
  const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
  const _p$11 = "button";
  const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelectorAll", [_p$11]);
  let _tmp$18;
  if (_bind$12.$tag === 1) {
    const _ok = _bind$12;
    _tmp$18 = _ok._0;
  } else {
    return _bind$12;
  }
  const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "from", [_tmp$18])]));
  const _p$12 = (v_n) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_n, "textContent");
  const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$19, "map", [_p$12]);
  let _tmp$20;
  if (_bind$13.$tag === 1) {
    const _ok = _bind$13;
    _tmp$20 = _ok._0;
  } else {
    return _bind$13;
  }
  const _tmp$21 = _tmp$20;
  const _p$13 = "";
  const _p$14 = "用于文档";
  const _p$15 = "教给本书";
  const _p$16 = "打开成果";
  const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$16, "deepEqual", [_tmp$21, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$13, _p$14, _p$15, _p$16])]);
  if (_bind$14.$tag === 1) {
    const _ok = _bind$14;
    _ok._0;
  } else {
    return _bind$14;
  }
  const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$17 = "strong";
  const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$17]);
  let _tmp$23;
  if (_bind$15.$tag === 1) {
    const _ok = _bind$15;
    _tmp$23 = _ok._0;
  } else {
    return _bind$15;
  }
  const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$23, "textContent");
  const _p$18 = "后台任务已完成";
  const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$22, "equal", [_tmp$24, _p$18]);
  if (_bind$16.$tag === 1) {
    const _ok = _bind$16;
    _ok._0;
  } else {
    return _bind$16;
  }
  const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$19 = "aside p";
  const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_document, "querySelector", [_p$19]);
  let _tmp$26;
  if (_bind$17.$tag === 1) {
    const _ok = _bind$17;
    _tmp$26 = _ok._0;
  } else {
    return _bind$17;
  }
  const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$26, "textContent");
  const _p$20 = "Open result";
  const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$25, "equal", [_tmp$27, _p$20]);
  if (_bind$18.$tag === 1) {
    const _ok = _bind$18;
    _ok._0;
  } else {
    return _bind$18;
  }
  const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "window"), "close", []);
  if (_bind$19.$tag === 1) {
    const _ok = _bind$19;
    _ok._0;
  } else {
    return _bind$19;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initialize(bindings) {
  const v_translations = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_runtime = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_localized_d_o_m = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = (arg_0) => {
    const v_search = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => {
      const _p$3 = "?locale=zh-Hans";
      return _p$3;
    });
    const _tmp$2 = { _0: "URLSearchParams", _1: _M0FP36vectie14moondesk_2dweb6bridge6global("URLSearchParams") };
    const _p$3 = "";
    const _tmp$3 = { _0: "cookie", _1: _p$3 };
    const _p$4 = "loading";
    const _tmp$4 = { _0: "readyState", _1: _p$4 };
    const _p$5 = () => _M0FP36vectie14moondesk_2dweb6bridge7missing;
    const _tmp$5 = { _0: "document", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, { _0: "addEventListener", _1: _p$5 }], 3)) };
    const _p$6 = () => _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    const _tmp$6 = { _0: "getItem", _1: _p$6 };
    const _p$7 = () => _M0FP36vectie14moondesk_2dweb6bridge7missing;
    const _tmp$7 = { _0: "localStorage", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, { _0: "setItem", _1: _p$7 }], 2)) };
    const _tmp$8 = { _0: "search", _1: v_search };
    const _p$8 = () => _M0FP36vectie14moondesk_2dweb6bridge7missing;
    const _tmp$9 = { _0: "location", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, { _0: "reload", _1: _p$8 }], 2)) };
    const _p$9 = "en-US";
    const _tmp$10 = { _0: "language", _1: _p$9 };
    const _p$10 = "en-US";
    const _tmp$11 = { _0: "navigator", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, { _0: "languages", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$10]) }], 2)) };
    const _p$11 = "";
    const v_context = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$5, _tmp$7, _tmp$9, _tmp$11, { _0: "window", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$11 }], 1)) }], 6));
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "instantiate");
    const _p$12 = "./interface-locale.js";
    const v_view = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [_p$12, v_context, v_translations.val]);
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _tmp$14 = { _0: "messageForTest", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_view, "message") };
    const _tmp$15 = { _0: "translateTextForTest", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_view, "translateText") };
    const _tmp$16 = { _0: "translateAttributeForTest", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_view, "translateAttribute") };
    const _tmp$17 = { _0: "storeLocale", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_view, "storeLocale") };
    const _p$13 = () => {
      const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_view, "selectedLocale", []);
      const _p$14 = "zh-Hans";
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$18, _p$14);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$15)) {
        const _p$16 = "系统语言";
        return _p$16;
      } else {
        const _p$16 = "System language";
        return _p$16;
      }
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "assign", [v_context, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, _tmp$15, _tmp$16, _tmp$17, { _0: "systemLanguageLabelForTest", _1: _p$13 }], 5))]);
  };
  v_runtime.val = _p$2;
  const _p$3 = (v_html, arg_1) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_locale = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => {
      const _p$4 = "zh-Hans";
      return _p$4;
    });
    const v_close = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "JSDOM");
    const _p$4 = `http://localhost/?workspace=coding&locale=${_M0FP36vectie14moondesk_2dweb6bridge4text(v_locale)}`;
    const _tmp$3 = { _0: "url", _1: _p$4 };
    const _p$5 = "outside-only";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$2, [v_html, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, { _0: "runScripts", _1: _p$5 }], 2))]);
    let v_dom;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_dom = _ok._0;
    } else {
      return _bind$3;
    }
    const v_observers = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const v__native_observer = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_dom, "window"), "MutationObserver");
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_dom, "window"), "MutationObserver", _M0FP36vectie14moondesk_2dweb6bridge15factory_2einner((arguments$$) => {
      const _p$6 = (v_callback) => _M0FP36vectie14moondesk_2dweb6bridge4list([v_callback]);
      const instance_4008 = _M0FP36vectie14moondesk_2dweb6bridge17inherit__instance(v__native_observer, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_p$6, arguments$$));
      const _p$7 = (_v_callback) => {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_observers, "push", [instance_4008]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_p$7, arguments$$);
      return instance_4008;
    }, v__native_observer));
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_dom, "window"), "close"), "bind", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_dom, "window")]);
    let _tmp$4;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$4 = _ok._0;
    } else {
      return _bind$4;
    }
    v_close.val = _tmp$4;
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_dom, "window");
    const _p$6 = () => {
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_observers);
      const _bind$6 = _bind$5.len;
      const _bind$7 = _bind$5.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$6) {
          const item_4193 = _bind$7[_];
          _M0FP36vectie14moondesk_2dweb6bridge4call(item_4193, "disconnect", []);
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_close.val, []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$5, "close", _p$6);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "instantiate");
    const _p$7 = "./interface-locale.js";
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$6, [_p$7, _M0FP36vectie14moondesk_2dweb6bridge3get(v_dom, "window"), v_translations.val]);
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
    const _p$8 = (v_resolve) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("setTimeout"), [v_resolve, 0]);
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$7, [_p$8]);
    let _tmp$8;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$8 = _ok._0;
    } else {
      return _bind$6;
    }
    const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$8, (_cont_param) => {
      let _err;
      _L: {
        const _bind$8 = _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS879(new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS2088State__0(_cont_param, v_dom));
        let _tmp$9;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$9 = _ok._0;
        } else {
          const _err$2 = _bind$8;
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
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _tmp$9 = _ok._0;
    } else {
      return _bind$7;
    }
    const _tmp$10 = _tmp$9;
    if (_tmp$10.$tag === 1) {
      const _Some = _tmp$10;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS879(new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS2088State__0(_payload, v_dom));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_localized_d_o_m.val = _p$3;
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "fs");
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("URL");
  const _p$4 = "./interface-locale.js";
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$4, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "meta"), "url")]);
  const _p$5 = "utf8";
  const v_module_source = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "readFileSync", [_tmp$4, _p$5]);
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "fs");
  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("URL");
  const _p$6 = "../../locales/en-US.json";
  const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$7, [_p$6, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "meta"), "url")]);
  const _p$7 = "utf8";
  const v_english_catalog = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "parse", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "readFileSync", [_tmp$8, _p$7])]);
  const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
  const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "fs");
  const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6global("URL");
  const _p$8 = "../../locales/zh-Hans.json";
  const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$11, [_p$8, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "meta"), "url")]);
  const _p$9 = "utf8";
  const v_chinese_catalog = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "parse", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "readFileSync", [_tmp$12, _p$9])]);
  const v_source = _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge4list([v_english_catalog, v_chinese_catalog])]), v_module_source);
  v_translations.val = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "english", _1: v_english_catalog }, { _0: "chinese", _1: v_chinese_catalog }], 2));
  const _p$10 = "main/capability_state.mbt";
  const _p$11 = "main/desk_mode_views.mbt";
  const _p$12 = "main/desk_code_assistance_views.mbt";
  const _p$13 = "main/mooncode_views.mbt";
  const _p$14 = "main/mooncode_editor_setup_views.mbt";
  const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$10, _p$11, _p$12, _p$13, _p$14]);
  const _p$15 = (v_path) => {
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "fs");
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [v_path, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "meta"), "url")]);
    const _p$16 = "utf8";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "readFileSync", [_tmp$15, _p$16]);
  };
  const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "map", [_p$15]);
  const _p$16 = "\n";
  const v_capability_sources = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "join", [_p$16]);
  const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$17 = "primary navigation uses explicit keys with catalog parity";
  const _p$18 = () => {
    const _p$19 = "nav.desk";
    const _p$20 = "nav.wiki";
    const _p$21 = "nav.code";
    const _p$22 = "nav.flow";
    const _p$23 = "nav.packs";
    const v_keys = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$19, _p$20, _p$21, _p$22, _p$23]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [v_english_catalog]), "sort", []), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [v_chinese_catalog]), "sort", [])]);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_keys);
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$16 = 0;
    while (true) {
      const _ = _tmp$16;
      if (_ < _bind$4) {
        const item_1963 = _bind$5[_];
        const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_english_catalog, _M0FP36vectie14moondesk_2dweb6bridge4text(item_1963));
        const _p$24 = `missing English catalog key: ${_M0FP36vectie14moondesk_2dweb6bridge4text(item_1963)}`;
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "ok", [_tmp$18, _p$24]);
        const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_chinese_catalog, _M0FP36vectie14moondesk_2dweb6bridge4text(item_1963));
        const _p$25 = `missing Simplified Chinese catalog key: ${_M0FP36vectie14moondesk_2dweb6bridge4text(item_1963)}`;
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$19, "ok", [_tmp$20, _p$25]);
        _tmp$16 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "fs");
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge6global("URL");
    const _p$24 = "main/moonwiki_command_palette_views.mbt";
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$18, [_p$24, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "meta"), "url")]);
    const _p$25 = "utf8";
    const v_source_text = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "readFileSync", [_tmp$19, _p$25]);
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$26 = "class=\"primary-nav-label\"";
    const _p$27 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$20, "match", [v_source_text, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$21, [_p$26, _p$27])]);
    const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$28 = "span\\([\\s\\S]*?\\.data_set\\([\\s\\S]*?\"i18n\",\\s*primary_navigation_i18n_key\\(mode\\)";
    const _p$29 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$22, "match", [v_source_text, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$23, [_p$28, _p$29])]);
    const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$30 = "\\.data_set\\(\"testid\", test_id\\)[\\s\\S]*?\\.data_set\\(\"i18n\"";
    const _p$31 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$24, "doesNotMatch", [v_source_text, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$25, [_p$30, _p$31])]);
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_keys);
    const _bind$7 = _bind$6.len;
    const _bind$8 = _bind$6.buf;
    let _tmp$26 = 0;
    while (true) {
      const _ = _tmp$26;
      if (_ < _bind$7) {
        const item_2561 = _bind$8[_];
        const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$32 = ".";
        const _p$33 = "\\.";
        const _p$34 = `\"${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(item_2561, "replaceAll", [_p$32, _p$33]))}\"`;
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$27, "match", [v_source_text, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$28, [_p$34])]);
        _tmp$26 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$15, [_p$17, _p$18]);
  const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$19 = "every explicit interface key used by the views exists in both catalogs";
  const _p$20 = () => {
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "fs");
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge6global("URL");
    const _p$21 = "./main/";
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$18, "readdirSync", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$19, [_p$21, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "meta"), "url")])]);
    const _p$22 = (v_name) => {
      const _p$23 = ".mbt";
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(v_name, "endsWith", [_p$23]), () => {
        const _p$24 = "test.mbt";
        const _p$25 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_name, "endsWith", [_p$24]));
        return _p$25;
      });
    };
    const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$20, "filter", [_p$22]);
    const _p$23 = (v_name) => {
      const _p$24 = `main/${_M0FP36vectie14moondesk_2dweb6bridge4text(v_name)}`;
      return _p$24;
    };
    const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$21, "map", [_p$23])]);
    const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
    const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "fs");
    const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge6global("URL");
    const _p$24 = "./";
    const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$24, "readdirSync", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$25, [_p$24, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "meta"), "url")])]);
    const _p$25 = (v_name) => {
      const _p$26 = ".js";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(v_name, "endsWith", [_p$26]);
    };
    const v_paths = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_tmp$22, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$23, "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$26, "filter", [_p$25])])]));
    const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge6global("Set");
    const _p$26 = (v_path) => {
      const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
      const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "fs");
      const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [v_path, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "meta"), "url")]);
      const _p$27 = "utf8";
      const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$29, "readFileSync", [_tmp$30, _p$27]);
      const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$28 = "[\"']((?:code|nav|common|pack|desk|flow|shell|task)\\.[a-z_]+)[\"']";
      const _p$29 = "g";
      const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$28, "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$31, "matchAll", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$32, [_p$28, _p$29])])])]));
      const _p$30 = (v_match) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_match, _M0FP36vectie14moondesk_2dweb6bridge4text(1));
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$33, "map", [_p$30]);
    };
    const v_keys = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$27, [_M0FP36vectie14moondesk_2dweb6bridge4call(v_paths, "flatMap", [_p$26])]);
    const _p$27 = "source";
    const _p$28 = "review";
    const _p$29 = "browser";
    const _p$30 = "terminal";
    const _p$31 = "compare";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$27, _p$28, _p$29, _p$30, _p$31]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$28 = 0;
    while (true) {
      const _ = _tmp$28;
      if (_ < _bind$4) {
        const item_3248 = _bind$5[_];
        const _p$32 = `code.pane_${_M0FP36vectie14moondesk_2dweb6bridge4text(item_3248)}`;
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_keys, "add", [_p$32]);
        _tmp$28 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$32 = "staged";
    const _p$33 = "working";
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$32, _p$33]));
    const _bind$7 = _bind$6.len;
    const _bind$8 = _bind$6.buf;
    let _tmp$29 = 0;
    while (true) {
      const _ = _tmp$29;
      if (_ < _bind$7) {
        const item_3356 = _bind$8[_];
        const _p$34 = "modified";
        const _p$35 = "added";
        const _p$36 = "deleted";
        const _p$37 = "renamed";
        const _p$38 = "copied";
        const _p$39 = "conflict";
        const _p$40 = "ignored";
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$34, _p$35, _p$36, _p$37, _p$38, _p$39, _p$40]));
        const _bind$10 = _bind$9.len;
        const _bind$11 = _bind$9.buf;
        let _tmp$30 = 0;
        while (true) {
          const _$2 = _tmp$30;
          if (_$2 < _bind$10) {
            const item_3398 = _bind$11[_$2];
            const _p$41 = `code.git_${_M0FP36vectie14moondesk_2dweb6bridge4text(item_3356)}_${_M0FP36vectie14moondesk_2dweb6bridge4text(item_3398)}`;
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_keys, "add", [_p$41]);
            _tmp$30 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$29 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_keys])]));
    const _p$34 = (v_key) => {
      const _p$35 = "_";
      const _p$36 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_key, "endsWith", [_p$35]));
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$36, () => {
        const _p$37 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_english_catalog, _M0FP36vectie14moondesk_2dweb6bridge4text(v_key)));
        return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$37, () => {
          const _p$38 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_chinese_catalog, _M0FP36vectie14moondesk_2dweb6bridge4text(v_key)));
          return _p$38;
        });
      });
    };
    const v_missing = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$30, "filter", [_p$34]);
    const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const _p$35 = "missing UI translation keys";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$31, "deepEqual", [v_missing, _tmp$32, _p$35]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$16, [_p$19, _p$20]);
  const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$21 = "Code headings distinguish default labels from user task titles";
  const _p$22 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$18 = v_localized_d_o_m.val;
    const _p$23 = "<div class=\"mooncode-context-bar\"><div><strong data-i18n-scope=\"interface\">New chat</strong><span data-i18n-scope=\"content\">Review</span></div></div><div class=\"mooncode-empty\"><h1 data-i18n-scope=\"interface\">Request saved</h1><h1 data-i18n-scope=\"content\">New chat</h1></div>";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$18, [_p$23]);
    let _tmp$19;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$19 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$19, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS880(new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS2238State__0(_cont_param, bindings));
        let _tmp$20;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$20 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$21 = _tmp$20;
        if (_tmp$21.$tag === 1) {
          const _Some = _tmp$21;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$20;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$20 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$21 = _tmp$20;
    if (_tmp$21.$tag === 1) {
      const _Some = _tmp$21;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS880(new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS2238State__0(_payload, bindings));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$17, [_p$21, _p$22]);
  const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$23 = "Book default headings and attachment actions translate without renaming content";
  const _p$24 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$19 = v_localized_d_o_m.val;
    const _p$25 = "<header class=\"wiki-chat-header\"><h2 data-i18n-scope=\"interface\" data-i18n=\"task.new\">New task</h2><h2 data-i18n-scope=\"content\">New task</h2></header>\n    <header class=\"wiki-viewer-header\"><h2 data-i18n-scope=\"interface\" data-i18n=\"task.document\">Document</h2><h2 data-i18n-scope=\"content\">Document</h2></header>\n    <div><span data-i18n-scope=\"content\">Skills</span><button aria-label=\"Remove attached file Skills\">×</button></div>";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$19, [_p$25]);
    let _tmp$20;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$20 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$20, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS881(new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS2388State__0(_cont_param, bindings));
        let _tmp$21;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$21 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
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
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$21 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$22 = _tmp$21;
    if (_tmp$22.$tag === 1) {
      const _Some = _tmp$22;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS881(new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS2388State__0(_payload, bindings));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$18, [_p$23, _p$24]);
  const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$25 = "secondary surface messages translate while book names and drafts stay authored";
  const _p$26 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$20 = v_localized_d_o_m.val;
    const _p$27 = "<div class=\"work-book-switcher\"><summary><span data-i18n-scope=\"interface\">No workspace</span></summary></div>\n    <div class=\"work-book-switcher\"><summary><span data-i18n-scope=\"content\">Review</span></summary></div>\n    <aside class=\"work-detail-drawer\"><h3>Preferences & glossary</h3><select aria-label=\"Preference type\"><option value=\"name\">Name & spelling</option></select>\n    <textarea placeholder=\"What MoonDesk should use or remember\">Results</textarea><p role=\"status\">Loading preferences…</p></aside>\n    <p id=\"refresh\">Refreshing 8 items</p><p id=\"package\">Inspecting package contents…</p>";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$20, [_p$27]);
    let _tmp$21;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$21 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$21, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS882(new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS2538State__0(_cont_param, bindings, v_chinese_catalog));
        let _tmp$22;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$22 = _ok._0;
        } else {
          const _err$2 = _bind$5;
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
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$22 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$23 = _tmp$22;
    if (_tmp$23.$tag === 1) {
      const _Some = _tmp$23;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS882(new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS2538State__0(_payload, bindings, v_chinese_catalog));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$19, [_p$25, _p$26]);
  const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$27 = "new and rerendered controls translate text, placeholders and icon tooltips together";
  const _p$28 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$21 = v_localized_d_o_m.val;
    const _p$29 = "<main></main>";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$21, [_p$29]);
    let _tmp$22;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$22 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$22, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS883(new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS2698State__2(_cont_param, bindings, _cont, _err_cont));
        let _tmp$23;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$23 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$24 = _tmp$23;
        if (_tmp$24.$tag === 1) {
          const _Some = _tmp$24;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$23;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$23 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$24 = _tmp$23;
    if (_tmp$24.$tag === 1) {
      const _Some = _tmp$24;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS883(new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS2698State__2(_payload, bindings, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$20, [_p$27, _p$28]);
  const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$29 = "translation leaves user content, technical values and nested attributes intact";
  const _p$30 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$22 = v_localized_d_o_m.val;
    const _p$31 = "<main>\n    <section data-i18n-scope=\"content\"><span title=\"Results\" aria-label=\"Ready\">Review</span></section>\n    <pre><span title=\"Ready\">Results</span></pre><textarea>Review</textarea>\n    <div contenteditable=\"true\">Results</div><button class=\"work-book-option\" title=\"Review\"><span>Review</span></button>\n    <p>2 ready · 2 installed</p><button aria-label=\"Details for Review: Ready\"></button>\n  </main>";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$22, [_p$31]);
    let _tmp$23;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$23 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$23, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS884(new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS3158State__0(_cont_param, bindings));
        let _tmp$24;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$24 = _ok._0;
        } else {
          const _err$2 = _bind$5;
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
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$24 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$25 = _tmp$24;
    if (_tmp$25.$tag === 1) {
      const _Some = _tmp$25;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS884(new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS3158State__0(_payload, bindings));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$21, [_p$29, _p$30]);
  const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$31 = "Desk section aliases translate without changing filenames, paths or rename fields";
  const _p$32 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _p$33 = "<div data-testid=\"desk-file-row\" title=\"inbox\" data-i18n-preserve=\"title\" data-path=\"inbox\">\n    <span class=\"desk-file-name\" data-i18n-scope=\"interface\"><strong data-i18n=\"desk.section_inbox\">Inbox</strong></span></div>\n    <span class=\"folder-label\" data-i18n-scope=\"interface\" data-i18n=\"desk.section_review_queue\">Review Queue</span>\n    <div data-testid=\"desk-file-row\" title=\"Skills\" data-i18n-preserve=\"title\" data-path=\"Skills\">\n      <span class=\"desk-file-name\" data-i18n-scope=\"content\"><strong>Skills</strong></span></div>\n    <span class=\"folder-label\">Tools</span><h3 data-i18n-scope=\"content\">Inbox</h3>\n    <input data-i18n-scope=\"content\" value=\"Review Queue\" placeholder=\"Review Queue\">";
    const v_fixture = _p$33;
    const _p$34 = "zh-Hans";
    const _p$35 = "en-US";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$34, _p$35]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    return _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS885(_cont, new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS3309_2afor__1(0, bindings, v_localized_d_o_m, v_fixture, _bind$4, _bind$5, _err_cont));
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$22, [_p$31, _p$32]);
  const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$33 = "explicit attribute keys update without replacing button icons";
  const _p$34 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$24 = v_localized_d_o_m.val;
    const _p$35 = "<button data-i18n-aria-label=\"shell.results\" data-i18n-data-tooltip=\"shell.results\"><svg></svg></button>";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$24, [_p$35]);
    let _tmp$25;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$25 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$25, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS886(new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS3618State__1(_cont_param, bindings, _cont, _err_cont));
        let _tmp$26;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$26 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$27 = _tmp$26;
        if (_tmp$27.$tag === 1) {
          const _Some = _tmp$27;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$26;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$26 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$27 = _tmp$26;
    if (_tmp$27.$tag === 1) {
      const _Some = _tmp$27;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS886(new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS3618State__1(_payload, bindings, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$23, [_p$33, _p$34]);
  const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$35 = "translated option labels preserve submitted values and selection";
  const _p$36 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$25 = v_localized_d_o_m.val;
    const _p$37 = "<select><option>low</option><option selected>high</option></select>";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$25, [_p$37]);
    let _tmp$26;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$26 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$26, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS887(new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS3908State__0(_cont_param, bindings));
        let _tmp$27;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$27 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$28 = _tmp$27;
        if (_tmp$28.$tag === 1) {
          const _Some = _tmp$28;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$27;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$27 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$28 = _tmp$27;
    if (_tmp$28.$tag === 1) {
      const _Some = _tmp$28;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS887(new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS3908State__0(_payload, bindings));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$24, [_p$35, _p$36]);
  const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$37 = "language preference stays in the workspace tools after a shell rerender";
  const _p$38 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$26 = v_localized_d_o_m.val;
    const _p$39 = "<header><div class=\"work-tools-options\"></div></header>";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$26, [_p$39]);
    let _tmp$27;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$27 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$27, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS888(new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS4058State__1(_cont_param, bindings, _cont, _err_cont));
        let _tmp$28;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$28 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$29 = _tmp$28;
        if (_tmp$29.$tag === 1) {
          const _Some = _tmp$29;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$28;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$28 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$29 = _tmp$28;
    if (_tmp$29.$tag === 1) {
      const _Some = _tmp$29;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS888(new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS4058State__1(_payload, bindings, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$25, [_p$37, _p$38]);
  const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$39 = "empty legacy keys still translate, missing keys keep their authored fallback";
  const _p$40 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$27 = v_localized_d_o_m.val;
    const _p$41 = "<p data-i18n=\"\">Execution controls are unavailable</p><button data-i18n-aria-label=\"missing.key\" aria-label=\"Action\">Action</button>";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$27, [_p$41]);
    let _tmp$28;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$28 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$28, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS889(new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS4348State__0(_cont_param, bindings));
        let _tmp$29;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$29 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$30 = _tmp$29;
        if (_tmp$30.$tag === 1) {
          const _Some = _tmp$30;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$29;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$29 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$30 = _tmp$29;
    if (_tmp$30.$tag === 1) {
      const _Some = _tmp$30;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS889(new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS4348State__0(_payload, bindings));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$26, [_p$39, _p$40]);
  const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$41 = "editor status observers settle when their labels are localized";
  const _p$42 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_observer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _tmp$28 = v_localized_d_o_m.val;
    const _p$43 = "<main><span id=\"cursor\"></span><button id=\"check\"></button></main>";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$28, [_p$43]);
    let _tmp$29;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$29 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$29, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS890(new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS4498State__1(_cont_param, bindings, v_observer, _cont, _err_cont));
        let _tmp$30;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$30 = _ok._0;
        } else {
          const _err$2 = _bind$5;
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
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$30 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$31 = _tmp$30;
    if (_tmp$31.$tag === 1) {
      const _Some = _tmp$31;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS890(new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS4498State__1(_payload, bindings, v_observer, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$27, [_p$41, _p$42]);
  const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$43 = "English stays English and an explicit language change removes the URL override";
  const _p$44 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$29 = v_localized_d_o_m.val;
    const _p$45 = "<button data-i18n=\"shell.start_task\">Start a task</button>";
    const _p$46 = "en-US";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$29, [_p$45, _p$46]);
    let _tmp$30;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$30 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$30, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS891(new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS4828State__0(_cont_param, bindings, v_runtime));
        let _tmp$31;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$31 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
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
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$31 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$32 = _tmp$31;
    if (_tmp$32.$tag === 1) {
      const _Some = _tmp$32;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS891(new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS4828State__0(_payload, bindings, v_runtime));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$28, [_p$43, _p$44]);
  const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$45 = "text templates translate dynamic UI copy";
  const _p$46 = () => {
    const v_context = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_runtime.val, []);
    const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$47 = "3 sessions";
    const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_context, "translateTextForTest", [_p$47]);
    const _p$48 = "3 个会话";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$30, "equal", [_tmp$31, _p$48]);
    const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$49 = "A copied MoonClaw service configuration points to an unavailable managed runtime; reinstall MoonClaw to repair it";
    const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_context, "translateTextForTest", [_p$49]);
    const _p$50 = "复制的 MoonClaw 服务配置指向不可用的托管运行时；请重新安装 MoonClaw 以修复。";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$32, "equal", [_tmp$33, _p$50]);
    const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$51 = "code.github_find_file";
    const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_context, "messageForTest", [_p$51]);
    const _p$52 = "查找 PR 文件";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$34, "equal", [_tmp$35, _p$52]);
    const _tmp$36 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$53 = "code.github_filter_count";
    const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_context, "messageForTest", [_p$53, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "visible", _1: 1 }, { _0: "total", _1: 260 }], 2))]);
    const _p$54 = "显示 1 / 260 个 PR 文件";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$36, "equal", [_tmp$37, _p$54]);
    const _tmp$38 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$55 = "code.github_conversation_context";
    const _p$56 = "4abc2389";
    const _tmp$39 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_context, "messageForTest", [_p$55, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "head", _1: _p$56 }], 1))]);
    const _p$57 = "在提交 4abc2389 评论 PR 对话 · 评论将对有权访问此 PR 的读者公开";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$38, "equal", [_tmp$39, _p$57]);
    const _tmp$40 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$58 = "code.github_line_location_right";
    const _p$59 = ".github/workflows/ci.yml";
    const _tmp$41 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_context, "messageForTest", [_p$58, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "path", _1: _p$59 }, { _0: "line", _1: 45 }], 2))]);
    const _p$60 = "评论 .github/workflows/ci.yml · 新文件第 45 行";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$40, "equal", [_tmp$41, _p$60]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$29, [_p$45, _p$46]);
  const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$47 = "accessibility attributes use explicit keys without mixed-language templates";
  const _p$48 = () => {
    const v_context = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_runtime.val, []);
    const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$49 = "Wiki";
    const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_context, "translateAttributeForTest", [_p$49]);
    const _p$50 = "知识库";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$31, "equal", [_tmp$32, _p$50]);
    const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$51 = "code.search_sessions";
    const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_context, "messageForTest", [_p$51]);
    const _p$52 = "搜索 MoonCode 会话";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$33, "equal", [_tmp$34, _p$52]);
    const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$53 = "code.search_sessions";
    const _tmp$36 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_context, "messageForTest", [_p$53]);
    const _p$54 = "Search MoonCode 个会话";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$35, "notEqual", [_tmp$36, _p$54]);
    const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "fs");
    const _tmp$38 = _M0FP36vectie14moondesk_2dweb6bridge6global("URL");
    const _p$55 = "main/mooncode_views.mbt";
    const _tmp$39 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$38, [_p$55, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "meta"), "url")]);
    const _p$56 = "utf8";
    const v_source_text = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$37, "readFileSync", [_tmp$39, _p$56]);
    const _tmp$40 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$41 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$57 = "data_set\\(\"i18n-aria-label\", \"code\\.search_sessions\"\\)";
    const _p$58 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$40, "match", [v_source_text, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$41, [_p$57, _p$58])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$30, [_p$47, _p$48]);
  const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$49 = "Code runtime messages use complete translations instead of matching fragments";
  const _p$50 = () => {
    const v_context = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_runtime.val, []);
    const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$51 = "MoonClaw is not installed";
    const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_context, "translateTextForTest", [_p$51]);
    const _p$52 = "尚未安装 MoonClaw";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$32, "equal", [_tmp$33, _p$52]);
    const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$53 = "code.moonclaw_not_installed";
    const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_context, "messageForTest", [_p$53]);
    const _p$54 = "尚未安装 MoonClaw";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$34, "equal", [_tmp$35, _p$54]);
    const _tmp$36 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$55 = "code.runtime_unavailable";
    const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_context, "messageForTest", [_p$55]);
    const _p$56 = "代码运行环境不可用";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$36, "equal", [_tmp$37, _p$56]);
    const _p$57 = "main/mooncode_views.mbt";
    const _p$58 = "main/mooncode_center_views.mbt";
    const _p$59 = "main/mooncode_editor_setup_views.mbt";
    const _tmp$38 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$57, _p$58, _p$59]);
    const _p$60 = (v_p) => {
      const _tmp$39 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "fs");
      const _tmp$40 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [v_p, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "meta"), "url")]);
      const _p$61 = "utf8";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$39, "readFileSync", [_tmp$40, _p$61]);
    };
    const _tmp$39 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$38, "map", [_p$60]);
    const _p$61 = "\n";
    const v_source_text = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$39, "join", [_p$61]);
    const _tmp$40 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$41 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$62 = "\"MoonClaw is not installed\" => \"code\\.moonclaw_not_installed\"";
    const _p$63 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$40, "match", [v_source_text, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$41, [_p$62, _p$63])]);
    const _tmp$42 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$43 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$64 = "mooncode_capability_title_i18n_key";
    const _p$65 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$42, "match", [v_source_text, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$43, [_p$64, _p$65])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$31, [_p$49, _p$50]);
  const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$51 = "system language choice uses one locale instead of a bilingual label";
  const _p$52 = () => {
    const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$34 = v_runtime.val;
    const _p$53 = "?locale=en-US";
    const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$34, [_p$53]), "systemLanguageLabelForTest", []);
    const _p$54 = "System language";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$33, "equal", [_tmp$35, _p$54]);
    const _tmp$36 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$37 = v_runtime.val;
    const _p$55 = "?locale=zh-Hans";
    const _tmp$38 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$37, [_p$55]), "systemLanguageLabelForTest", []);
    const _p$56 = "系统语言";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$36, "equal", [_tmp$38, _p$56]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$32, [_p$51, _p$52]);
  const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$53 = "ordinary Code assistance capability copy translates in Simplified Chinese";
  const _p$54 = () => {
    const v_context = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_runtime.val, []);
    const _p$55 = "Optional capability";
    const _p$56 = "Code assistance";
    const _p$57 = "Code assistance is ready";
    const _p$58 = "You can start or continue Code conversations.";
    const _p$59 = "Code assistance is stopped";
    const _p$60 = "Start Code assistance before beginning a conversation.";
    const _p$61 = "Configure models in MoonGate";
    const _p$62 = "Open MoonGate to add a model provider and connect it to MoonDesk, then check again.";
    const _p$63 = "Code assistance is not installed";
    const _p$64 = "Install Code assistance to use Code conversations.";
    const _p$65 = "Code assistance needs configuration";
    const _p$66 = "Review the configuration before using Code assistance.";
    const _p$67 = "Code assistance is not supported here";
    const _p$68 = "You can continue with Pages and files without local Code assistance.";
    const _p$69 = "Code assistance status is unavailable";
    const _p$70 = "Check again when status information is available. Pages and files remain available.";
    const _p$71 = "running";
    const _p$72 = "installed, stopped";
    const _p$73 = "setup needed";
    const _p$74 = "not installed";
    const _p$75 = "needs configuration";
    const _p$76 = "not supported";
    const _p$77 = "checking";
    const _p$78 = "Start Code assistance";
    const _p$79 = "Install Code assistance";
    const _p$80 = "Open MoonGate";
    const _p$81 = "Review configuration";
    const _p$82 = "Check again";
    const _p$83 = "Installing Code assistance…";
    const _p$84 = "Preparing Code assistance. This can take a moment.";
    const v_copy = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$55, _p$56, _p$57, _p$58, _p$59, _p$60, _p$61, _p$62, _p$63, _p$64, _p$65, _p$66, _p$67, _p$68, _p$69, _p$70, _p$71, _p$72, _p$73, _p$74, _p$75, _p$76, _p$77, _p$78, _p$79, _p$80, _p$81, _p$82, _p$83, _p$84]);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_copy);
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$34 = 0;
    while (true) {
      const _ = _tmp$34;
      if (_ < _bind$4) {
        const item_20270 = _bind$5[_];
        const v_translated = _M0FP36vectie14moondesk_2dweb6bridge4call(v_context, "translateTextForTest", [item_20270]);
        const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$85 = `expected Simplified Chinese for: ${_M0FP36vectie14moondesk_2dweb6bridge4text(item_20270)}`;
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$35, "notEqual", [v_translated, item_20270, _p$85]);
        _tmp$34 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$85 = "MoonClaw needs setup";
    const _p$86 = "Enable the installed MoonClaw product from MoonGate; no path or service file editing is required here.";
    const _p$87 = "Open MoonGate setup";
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$85, _p$86, _p$87]));
    const _bind$7 = _bind$6.len;
    const _bind$8 = _bind$6.buf;
    let _tmp$35 = 0;
    while (true) {
      const _ = _tmp$35;
      if (_ < _bind$7) {
        const item_20457 = _bind$8[_];
        const _tmp$36 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_source, "includes", [item_20457]);
        const _p$88 = `generated catalog retained legacy copy: ${_M0FP36vectie14moondesk_2dweb6bridge4text(item_20457)}`;
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$36, "equal", [_tmp$37, false, _p$88]);
        _tmp$35 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$33, [_p$53, _p$54]);
  const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$55 = "ordinary Code assistance source keys have complete catalog parity";
  const _p$56 = () => {
    const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$36 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [v_chinese_catalog]), "sort", []);
    const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [v_english_catalog]), "sort", []);
    const _p$57 = "English and Simplified Chinese catalog keys differ";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$35, "deepEqual", [_tmp$36, _tmp$37, _p$57]);
    const _tmp$38 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
    const _tmp$39 = _M0FP36vectie14moondesk_2dweb6bridge6global("Set");
    const _tmp$40 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
    const _tmp$41 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$58 = "\"(code\\.assistance_[^\"]+)\"";
    const _p$59 = "g";
    const _tmp$42 = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$40, "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_capability_sources, "matchAll", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$41, [_p$58, _p$59])])])]));
    const _p$60 = (v_match) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_match, _M0FP36vectie14moondesk_2dweb6bridge4text(1));
    const v_rendered_keys = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$38, "from", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$39, [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$42, "map", [_p$60])])])])), "sort", []);
    const _tmp$43 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [v_english_catalog]);
    const _p$61 = (v_key) => {
      const _p$62 = "code.assistance_";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(v_key, "startsWith", [_p$62]);
    };
    const v_catalog_keys = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$43, "filter", [_p$61]), "sort", []);
    const _tmp$44 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$62 = "ordinary Code-assistance source and catalog keys differ";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$44, "deepEqual", [v_rendered_keys, v_catalog_keys, _p$62]);
    const v_context = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_runtime.val, []);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_rendered_keys);
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$45 = 0;
    while (true) {
      const _ = _tmp$45;
      if (_ < _bind$4) {
        const item_21447 = _bind$5[_];
        const _tmp$46 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$47 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_context, "messageForTest", [item_21447]);
        const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_chinese_catalog, _M0FP36vectie14moondesk_2dweb6bridge4text(item_21447));
        const _p$63 = `generated catalog does not resolve ${_M0FP36vectie14moondesk_2dweb6bridge4text(item_21447)}`;
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$46, "equal", [_tmp$47, _tmp$48, _p$63]);
        const _tmp$49 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$50 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_chinese_catalog, _M0FP36vectie14moondesk_2dweb6bridge4text(item_21447));
        const _tmp$51 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_english_catalog, _M0FP36vectie14moondesk_2dweb6bridge4text(item_21447));
        const _p$64 = `Simplified Chinese falls back to English for ${_M0FP36vectie14moondesk_2dweb6bridge4text(item_21447)}`;
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$49, "notEqual", [_tmp$50, _tmp$51, _p$64]);
        _tmp$45 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$34, [_p$55, _p$56]);
  const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$57 = "Book conversations translate actions and preserve identical names in the report";
  const _p$58 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$36 = v_localized_d_o_m.val;
    const _p$59 = "<div class=\"wiki-chat-message\">\n    <span class=\"wiki-chat-speaker\">You</span><p>You</p>\n    <button aria-label=\"Pin answer to synthesis\" title=\"Copy answer as Markdown\"></button>\n    <button>Use in document</button><button>Teach this book</button></div>\n    <aside><strong>Background check completed</strong><p data-i18n-scope=\"content\">Open result</p>\n    <button>Open result</button></aside>";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$36, [_p$59]);
    let _tmp$37;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$37 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$37, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS892(new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS4988State__0(_cont_param, bindings));
        let _tmp$38;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$38 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$39 = _tmp$38;
        if (_tmp$39.$tag === 1) {
          const _Some = _tmp$39;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$38;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$38 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$39 = _tmp$38;
    if (_tmp$39.$tag === 1) {
      const _Some = _tmp$39;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initializeN16_2aasync__driverS892(new _M0DTP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs68_24vectie_2fmoondesk_2dweb_2fmoonsuite__i18n__test__mjs_2einitializeL5StateS4988State__0(_payload, bindings));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$35, [_p$57, _p$58]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moondesk_2dweb26moonsuite__i18n__test__mjs10initialize({meta: import.meta, "instantiate": deskImport0["instantiate"], "assert": deskImport1["default"], "fs": deskImport2["default"], "test": deskImport3["default"], "vm": deskImport4["default"], "JSDOM": deskImport5["JSDOM"]});
