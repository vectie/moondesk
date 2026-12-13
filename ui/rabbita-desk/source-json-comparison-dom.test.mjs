// Generated from ui/desk-web/source_json_comparison_dom_test_mjs/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "node:test"
import * as deskImport1 from "node:assert/strict"
import * as deskImport2 from "node:fs"
import * as deskImport3 from "./source-editor-runtime.js"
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
function _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS2198State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS2198State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS2198State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS2198State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
_M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
}
_M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21) {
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
}
_M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21) {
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
}
_M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__5.prototype.$tag = 5;
function _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__6(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22) {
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
}
_M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__6.prototype.$tag = 6;
function _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__7(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22) {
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
}
_M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__7.prototype.$tag = 7;
function _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__8(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22) {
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
}
_M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__8.prototype.$tag = 8;
function _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1978State__0(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1978State__0.prototype.$tag = 0;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1718State__0(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1718State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1638State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1638State__0.prototype.$tag = 0;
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
function _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS793(_state) {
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
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS793(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_cont_param));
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
    return _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS793(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS812(_state) {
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
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS812(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_cont_param));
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
    return _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS812(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_err));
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
function _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS856(_state) {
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
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS856(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(_cont_param));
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
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS856(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(_cont_param));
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
      return _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS856(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(_payload));
    }
  }
  return _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS856(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(_err));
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
function _M0FP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs10initializeN16_2aasync__driverS897(_state) {
  const _State_0 = _state;
  const v_original_revoke = _State_0._3;
  const v_original_create = _State_0._2;
  const v_original = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), v_original]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), "createObjectURL", v_original_create);
  _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), "revokeObjectURL", v_original_revoke);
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
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_failure);
    let _tmp$2;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$2 = _ok._0;
    } else {
      return _bind$4;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs10initializeN16_2aasync__driverS898(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const _arg = _State_0._2;
      const _arg$2 = _State_0._1;
      const _cont_param = _State_0._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "parse", [_cont_param]);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$2, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$3, "counts"), "total"), 0]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _arg = _State_1._11;
      const _arg$2 = _State_1._10;
      const _err_cont = _State_1._9;
      const _cont = _State_1._8;
      const v_rows = _State_1._7;
      const v_compare = _State_1._6;
      const v_status = _State_1._5;
      const v_control = _State_1._4;
      const v_editor = _State_1._3;
      const v_downloads = _State_1._2;
      const bindings = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "parse", [_cont_param]);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$2, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$3, "changes"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "after"), "json"), "length"), 4502]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_compare, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "value")]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_rows, []);
      let _tmp$5;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$5 = _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$5, "length"), 0]);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_status, []);
      let _tmp$7;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$7 = _ok._0;
      } else {
        return _bind$8;
      }
      const _tmp$8 = _tmp$7;
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$2 = "No value differences";
      const _p$3 = "";
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "match", [_tmp$8, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$9, [_p$2, _p$3])]);
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$4 = "download";
      const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control, [_p$4]);
      let _tmp$11;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$11 = _ok._0;
      } else {
        return _bind$10;
      }
      const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$11, "disabled"), false]);
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _ok._0;
      } else {
        return _bind$11;
      }
      const _p$5 = "download";
      const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control, [_p$5]);
      let _tmp$12;
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        _tmp$12 = _ok._0;
      } else {
        return _bind$12;
      }
      const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$12, "click", []);
      if (_bind$13.$tag === 1) {
        const _ok = _bind$13;
        _ok._0;
      } else {
        return _bind$13;
      }
      const _arg$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _arg$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
      const _tmp$13 = v_downloads.val;
      const _p$6 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
      const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$13, "at", [_p$6]);
      let _tmp$14;
      if (_bind$14.$tag === 1) {
        const _ok = _bind$14;
        _tmp$14 = _ok._0;
      } else {
        return _bind$14;
      }
      const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$14, "blob"), "text", []);
      let _tmp$15;
      if (_bind$15.$tag === 1) {
        const _ok = _bind$15;
        _tmp$15 = _ok._0;
      } else {
        return _bind$15;
      }
      const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$15, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$17 = _M0FP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs10initializeN16_2aasync__driverS898(new _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS2198State__0(_cont_param$2, _arg$3, _arg$4));
          let _tmp$16;
          if (_bind$17.$tag === 1) {
            const _ok = _bind$17;
            _tmp$16 = _ok._0;
          } else {
            const _err$2 = _bind$17;
            _err = _err$2._0;
            break _L;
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
      if (_bind$16.$tag === 1) {
        const _ok = _bind$16;
        _tmp$16 = _ok._0;
      } else {
        return _bind$16;
      }
      const _tmp$17 = _tmp$16;
      if (_tmp$17.$tag === 1) {
        const _Some = _tmp$17;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS2198State__0(_payload, _arg$3, _arg$4);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs10initializeN16_2aasync__driverS899(_state) {
  const _State_0 = _state;
  const _arg = _State_0._5;
  const _arg$2 = _State_0._4;
  const v_status = _State_0._3;
  const v_control = _State_0._2;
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
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$2, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$2, "changes"), "length"), 61]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _p$2 = "previous";
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control, [_p$2]);
  let _tmp$3;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$3 = _ok._0;
  } else {
    return _bind$5;
  }
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "click", []);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_status, []);
  let _tmp$5;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _tmp$5 = _ok._0;
  } else {
    return _bind$7;
  }
  const _tmp$6 = _tmp$5;
  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
  const _p$3 = "26–50 of 61";
  const _p$4 = "";
  const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "match", [_tmp$6, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$7, [_p$3, _p$4])]);
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _ok._0;
  } else {
    return _bind$8;
  }
  const _p$5 = "previous";
  const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control, [_p$5]);
  let _tmp$8;
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _tmp$8 = _ok._0;
  } else {
    return _bind$9;
  }
  const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "click", []);
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _ok._0;
  } else {
    return _bind$10;
  }
  const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$6 = "previous";
  const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control, [_p$6]);
  let _tmp$10;
  if (_bind$11.$tag === 1) {
    const _ok = _bind$11;
    _tmp$10 = _ok._0;
  } else {
    return _bind$11;
  }
  const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$10, "disabled"), true]);
  if (_bind$12.$tag === 1) {
    const _ok = _bind$12;
    _ok._0;
  } else {
    return _bind$12;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs10initializeN16_2aasync__driverS900(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._14;
        const _cont = _State_1._13;
        const v_rows = _State_1._12;
        const v_compare = _State_1._11;
        const v_status = _State_1._10;
        const v_control = _State_1._9;
        const v_editor = _State_1._8;
        const v_fixture = _State_1._7;
        const v_source_inputs = _State_1._6;
        const v_revoked = _State_1._5;
        const v_timers = _State_1._4;
        const v_downloads = _State_1._3;
        const v_t = _State_1._2;
        const bindings = _State_1._1;
        const _p$2 = "download failure is visible and does not edit source or lose the report";
        const _p$3 = () => {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_compare, []);
          const v_count = _M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs, "length");
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("URL");
          const _p$4 = () => {
            const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
            const _p$5 = "download unavailable";
            return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$5]));
          };
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "createObjectURL", _p$4);
          const _p$5 = "download";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control, [_p$5]), "click", []);
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
          const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_status, []);
          const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$6 = "Could not download comparison: download unavailable";
          const _p$7 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "match", [_tmp$5, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_p$6, _p$7])]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_rows, []), "length"), 6]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "value"), v_fixture]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs, "length"), v_count]);
          const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_timers);
          const _bind$4 = _bind$3.len;
          const _bind$5 = _bind$3.buf;
          let _tmp$7 = 0;
          while (true) {
            const _ = _tmp$7;
            if (_ < _bind$4) {
              const item_15631 = _bind$5[_];
              _M0FP36vectie14moondesk_2dweb6bridge6invoke(item_15631, []);
              _tmp$7 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_revoked, "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_downloads.val, "length")]);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_t, "test", [_p$2, _p$3]);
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
            const _bind$5 = _M0FP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs10initializeN16_2aasync__driverS900(new _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__0(_cont_param));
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
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__0(_payload);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._19;
        const _cont$2 = _State_2._18;
        const v_reopen = _State_2._17;
        const v_rows$2 = _State_2._16;
        const v_compare$2 = _State_2._15;
        const v_status$2 = _State_2._14;
        const v_field = _State_2._13;
        const v_control$2 = _State_2._12;
        const v_language = _State_2._11;
        const v_editor$2 = _State_2._10;
        const v_surface = _State_2._9;
        const v_fixture$2 = _State_2._8;
        const v_source_inputs$2 = _State_2._7;
        const v_revoked$2 = _State_2._6;
        const v_timers$2 = _State_2._5;
        const v_emit = _State_2._4;
        const v_downloads$2 = _State_2._3;
        const v_t$2 = _State_2._2;
        const bindings$2 = _State_2._1;
        const _p$4 = "context switches, non-JSON mode, clear and reopen forget previous reference and report";
        const _p$5 = () => {
          const _p$6 = "run";
          const v_old = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$2, [_p$6]);
          const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_surface.val, "dataset");
          const _p$7 = "other.json";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$6, "sourcePath", _p$7);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_old, "click", []);
          const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
          const _p$8 = "reference";
          const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field, [_p$8]), "value");
          const _p$9 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "equal", [_tmp$8, _p$9]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_rows$2, []), "length"), 0]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_compare$2, []);
          const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_surface.val, "dataset");
          const _p$10 = "other-book";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$9, "workspaceId", _p$10);
          const _tmp$10 = v_emit.val;
          const _p$11 = "scroll";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_p$11, v_editor$2.val]);
          const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
          const _p$12 = "reference";
          const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field, [_p$12]), "value");
          const _p$13 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "equal", [_tmp$12, _p$13]);
          const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
          const _p$14 = "download";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$2, [_p$14]), "disabled"), true]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_compare$2, []);
          const _tmp$14 = v_language.val;
          const _p$15 = "Plain text";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$14, "textContent", _p$15);
          const _tmp$15 = v_emit.val;
          const _p$16 = "scroll";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$15, [_p$16, v_editor$2.val]);
          const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
          const _tmp$17 = v_surface.val;
          const _p$17 = "[data-json-comparison]";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "querySelector", [_p$17]), "hidden"), true]);
          const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
          const _p$18 = "reference";
          const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field, [_p$18]), "value");
          const _p$19 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$18, "equal", [_tmp$19, _p$19]);
          const _tmp$20 = v_language.val;
          const _p$20 = "JSON";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$20, "textContent", _p$20);
          const _tmp$21 = v_emit.val;
          const _p$21 = "scroll";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$21, [_p$21, v_editor$2.val]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_rows$2, []), "length"), 0]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_compare$2, []);
          const _p$22 = "clear";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$2, [_p$22]), "click", []);
          const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
          const _p$23 = "reference";
          const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field, [_p$23]), "value");
          const _p$24 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$22, "equal", [_tmp$23, _p$24]);
          const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
          const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_status$2, []);
          const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$25 = "Comparison cleared";
          const _p$26 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$24, "match", [_tmp$25, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$26, [_p$25, _p$26])]);
          const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
          const _p$27 = "download";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$27, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$2, [_p$27]), "disabled"), true]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_compare$2, []);
          const _p$28 = "download";
          const v_closed = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$2, [_p$28]);
          const v_count = _M0FP36vectie14moondesk_2dweb6bridge3get(v_downloads$2.val, "length");
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen, []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_closed, "click", []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_downloads$2.val, "length"), v_count]);
          const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
          const _p$29 = "reference";
          const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field, [_p$29]), "value");
          const _p$30 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$28, "equal", [_tmp$29, _p$30]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_rows$2, []), "length"), 0]);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_t$2, "test", [_p$4, _p$5]);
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
            const _bind$7 = _M0FP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs10initializeN16_2aasync__driverS900(new _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__1(_cont_param, bindings$2, v_t$2, v_downloads$2, v_timers$2, v_revoked$2, v_source_inputs$2, v_fixture$2, v_editor$2, v_control$2, v_status$2, v_compare$2, v_rows$2, _cont$2, _err_cont$2));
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
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__1(_payload, bindings$2, v_t$2, v_downloads$2, v_timers$2, v_revoked$2, v_source_inputs$2, v_fixture$2, v_editor$2, v_control$2, v_status$2, v_compare$2, v_rows$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._20;
        const _cont$3 = _State_3._19;
        const v_reopen$2 = _State_3._18;
        const v_rows$3 = _State_3._17;
        const v_compare$3 = _State_3._16;
        const v_status$3 = _State_3._15;
        const v_field$2 = _State_3._14;
        const v_control$3 = _State_3._13;
        const v_language$2 = _State_3._12;
        const v_editor$3 = _State_3._11;
        const v_surface$2 = _State_3._10;
        const v_reference = _State_3._9;
        const v_fixture$3 = _State_3._8;
        const v_source_inputs$3 = _State_3._7;
        const v_revoked$3 = _State_3._6;
        const v_timers$3 = _State_3._5;
        const v_emit$2 = _State_3._4;
        const v_downloads$3 = _State_3._3;
        const v_t$3 = _State_3._2;
        const bindings$3 = _State_3._1;
        const _p$6 = "loading or saving blocks actions and requires an explicit new comparison on recovery";
        const _p$7 = () => {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen$2, []);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_compare$3, []);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_editor$3.val, "disabled", true);
          const _tmp$9 = v_emit$2.val;
          const _p$8 = "scroll";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$8, v_editor$3.val]);
          const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
          const _p$9 = "reference";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$2, [_p$9]), "disabled"), true]);
          const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
          const _p$10 = "run";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$3, [_p$10]), "disabled"), true]);
          const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
          const _p$11 = "clear";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$3, [_p$11]), "disabled"), true]);
          const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
          const _p$12 = "download";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$3, [_p$12]), "disabled"), true]);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_editor$3.val, "disabled", false);
          const _tmp$14 = v_emit$2.val;
          const _p$13 = "scroll";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$14, [_p$13, v_editor$3.val]);
          const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
          const _p$14 = "reference";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$2, [_p$14]), "value"), v_reference]);
          const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
          const _p$15 = "run";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$3, [_p$15]), "disabled"), false]);
          const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
          const _p$16 = "download";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$3, [_p$16]), "disabled"), true]);
          const _p$17 = "run";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$3, [_p$17]), "click", []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_rows$3, []), "length"), 6]);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_t$3, "test", [_p$6, _p$7]);
        let _tmp$9;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$9 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$9, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$9 = _M0FP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs10initializeN16_2aasync__driverS900(new _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__2(_cont_param, bindings$3, v_t$3, v_downloads$3, v_emit$2, v_timers$3, v_revoked$3, v_source_inputs$3, v_fixture$3, v_surface$2, v_editor$3, v_language$2, v_control$3, v_field$2, v_status$3, v_compare$3, v_rows$3, v_reopen$2, _cont$3, _err_cont$3));
            let _bind$10;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _bind$10 = _ok._0;
            } else {
              const _err$2 = _bind$9;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$10 === undefined) {
              return;
            } else {
              const _Some = _bind$10;
              const _payload = _Some;
              _cont$3(_payload);
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$10;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$10 = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$11 = _tmp$10;
        if (_tmp$11.$tag === 1) {
          const _Some = _tmp$11;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__2(_payload, bindings$3, v_t$3, v_downloads$3, v_emit$2, v_timers$3, v_revoked$3, v_source_inputs$3, v_fixture$3, v_surface$2, v_editor$3, v_language$2, v_control$3, v_field$2, v_status$3, v_compare$3, v_rows$3, v_reopen$2, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._21;
        const _cont$4 = _State_4._20;
        const v_reopen$3 = _State_4._19;
        const v_selects = _State_4._18;
        const v_rows$4 = _State_4._17;
        const v_compare$4 = _State_4._16;
        const v_status$4 = _State_4._15;
        const v_field$3 = _State_4._14;
        const v_control$4 = _State_4._13;
        const v_language$3 = _State_4._12;
        const v_editor$4 = _State_4._11;
        const v_surface$3 = _State_4._10;
        const v_reference$2 = _State_4._9;
        const v_fixture$4 = _State_4._8;
        const v_source_inputs$4 = _State_4._7;
        const v_revoked$4 = _State_4._6;
        const v_timers$4 = _State_4._5;
        const v_emit$3 = _State_4._4;
        const v_downloads$4 = _State_4._3;
        const v_t$4 = _State_4._2;
        const bindings$4 = _State_4._1;
        const _p$8 = "long previews remain bounded while report retains full content; root changes can be selected";
        const _p$9 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$5, _err_cont$5) => {
          const _p$10 = "long.json";
          const _p$11 = "\"";
          const _p$12 = "x";
          const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_p$12, "repeat", [4500]);
          let _tmp$12;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$12 = _ok._0;
          } else {
            return _bind$9;
          }
          const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$11, _tmp$12);
          const _p$13 = "\"";
          const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_reopen$3, [_p$10, _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$13, _p$13)]);
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _ok._0;
          } else {
            return _bind$10;
          }
          const _p$14 = "null";
          const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_compare$4, [_p$14]);
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _ok._0;
          } else {
            return _bind$11;
          }
          const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
          const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_rows$4, []);
          let _tmp$15;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _tmp$15 = _ok._0;
          } else {
            return _bind$12;
          }
          const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$15, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "children"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "textContent");
          const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$15 = "\\(root\\)";
          const _p$16 = "";
          const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$14, "match", [_tmp$16, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$17, [_p$15, _p$16])]);
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _ok._0;
          } else {
            return _bind$13;
          }
          const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
          const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_rows$4, []);
          let _tmp$19;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _tmp$19 = _ok._0;
          } else {
            return _bind$14;
          }
          const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$19, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "children"), _M0FP36vectie14moondesk_2dweb6bridge4text(2)), "textContent");
          const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$17 = "Preview shortened";
          const _p$18 = "";
          const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$18, "match", [_tmp$20, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$21, [_p$17, _p$18])]);
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _ok._0;
          } else {
            return _bind$15;
          }
          const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
          const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_rows$4, []);
          let _tmp$23;
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _tmp$23 = _ok._0;
          } else {
            return _bind$16;
          }
          const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$23, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "children"), _M0FP36vectie14moondesk_2dweb6bridge4text(2)), "textContent"), "length"), 1200, "<");
          const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$22, "ok", [_p$19]);
          if (_bind$17.$tag === 1) {
            const _ok = _bind$17;
            _ok._0;
          } else {
            return _bind$17;
          }
          const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_selects, []);
          let _tmp$24;
          if (_bind$18.$tag === 1) {
            const _ok = _bind$18;
            _tmp$24 = _ok._0;
          } else {
            return _bind$18;
          }
          const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$24, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "click", []);
          if (_bind$19.$tag === 1) {
            const _ok = _bind$19;
            _ok._0;
          } else {
            return _bind$19;
          }
          const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$4.val, "selectionStart"), 0]);
          if (_bind$20.$tag === 1) {
            const _ok = _bind$20;
            _ok._0;
          } else {
            return _bind$20;
          }
          const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$4.val, "selectionEnd"), 4502]);
          if (_bind$21.$tag === 1) {
            const _ok = _bind$21;
            _ok._0;
          } else {
            return _bind$21;
          }
          const _p$20 = "download";
          const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control$4, [_p$20]);
          let _tmp$25;
          if (_bind$22.$tag === 1) {
            const _ok = _bind$22;
            _tmp$25 = _ok._0;
          } else {
            return _bind$22;
          }
          const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$25, "click", []);
          if (_bind$23.$tag === 1) {
            const _ok = _bind$23;
            _ok._0;
          } else {
            return _bind$23;
          }
          const _arg = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
          const _arg$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
          const _tmp$26 = v_downloads$4.val;
          const _p$21 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
          const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$26, "at", [_p$21]);
          let _tmp$27;
          if (_bind$24.$tag === 1) {
            const _ok = _bind$24;
            _tmp$27 = _ok._0;
          } else {
            return _bind$24;
          }
          const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$27, "blob"), "text", []);
          let _tmp$28;
          if (_bind$25.$tag === 1) {
            const _ok = _bind$25;
            _tmp$28 = _ok._0;
          } else {
            return _bind$25;
          }
          const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$28, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$27 = _M0FP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs10initializeN16_2aasync__driverS898(new _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS2198State__1(_cont_param, bindings$4, v_downloads$4, v_editor$4, v_control$4, v_status$4, v_compare$4, v_rows$4, _cont$5, _err_cont$5, _arg, _arg$2));
              let _tmp$29;
              if (_bind$27.$tag === 1) {
                const _ok = _bind$27;
                _tmp$29 = _ok._0;
              } else {
                const _err$2 = _bind$27;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$30 = _tmp$29;
              if (_tmp$30.$tag === 1) {
                const _Some = _tmp$30;
                const _payload = _Some._0;
                _cont$5(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$5(_err);
          }, _err_cont$5);
          let _tmp$29;
          if (_bind$26.$tag === 1) {
            const _ok = _bind$26;
            _tmp$29 = _ok._0;
          } else {
            return _bind$26;
          }
          const _tmp$30 = _tmp$29;
          if (_tmp$30.$tag === 1) {
            const _Some = _tmp$30;
            const _payload = _Some._0;
            return _M0FP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs10initializeN16_2aasync__driverS898(new _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS2198State__1(_payload, bindings$4, v_downloads$4, v_editor$4, v_control$4, v_status$4, v_compare$4, v_rows$4, _cont$5, _err_cont$5, _arg, _arg$2));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        });
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_t$4, "test", [_p$8, _p$9]);
        let _tmp$12;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$12 = _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$12, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$11 = _M0FP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs10initializeN16_2aasync__driverS900(new _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__3(_cont_param, bindings$4, v_t$4, v_downloads$4, v_emit$3, v_timers$4, v_revoked$4, v_source_inputs$4, v_fixture$4, v_reference$2, v_surface$3, v_editor$4, v_language$3, v_control$4, v_field$3, v_status$4, v_compare$4, v_rows$4, v_reopen$3, _cont$4, _err_cont$4));
            let _bind$12;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _bind$12 = _ok._0;
            } else {
              const _err$2 = _bind$11;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$12 === undefined) {
              return;
            } else {
              const _Some = _bind$12;
              const _payload = _Some;
              _cont$4(_payload);
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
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
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__3(_payload, bindings$4, v_t$4, v_downloads$4, v_emit$3, v_timers$4, v_revoked$4, v_source_inputs$4, v_fixture$4, v_reference$2, v_surface$3, v_editor$4, v_language$3, v_control$4, v_field$3, v_status$4, v_compare$4, v_rows$4, v_reopen$3, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._21;
        const _cont$5 = _State_5._20;
        const v_reopen$4 = _State_5._19;
        const v_selects$2 = _State_5._18;
        const v_rows$5 = _State_5._17;
        const v_compare$5 = _State_5._16;
        const v_status$5 = _State_5._15;
        const v_field$4 = _State_5._14;
        const v_control$5 = _State_5._13;
        const v_language$4 = _State_5._12;
        const v_editor$5 = _State_5._11;
        const v_surface$4 = _State_5._10;
        const v_reference$3 = _State_5._9;
        const v_fixture$5 = _State_5._8;
        const v_source_inputs$5 = _State_5._7;
        const v_revoked$5 = _State_5._6;
        const v_timers$5 = _State_5._5;
        const v_emit$4 = _State_5._4;
        const v_downloads$5 = _State_5._3;
        const v_t$5 = _State_5._2;
        const bindings$5 = _State_5._1;
        const _p$10 = "pagination covers all differences and stale page controls cannot select";
        const _p$11 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$6, _err_cont$6) => {
          const _p$12 = "list.json";
          const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
          const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
          const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 61 }], 1));
          const _p$13 = (_v__, v_i) => _M0FP36vectie14moondesk_2dweb6bridge3add(v_i, 1);
          const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$16, "from", [_tmp$17, _p$13]);
          let _tmp$18;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _tmp$18 = _ok._0;
          } else {
            return _bind$11;
          }
          const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$15, "stringify", [_tmp$18]);
          let _tmp$19;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _tmp$19 = _ok._0;
          } else {
            return _bind$12;
          }
          const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_reopen$4, [_p$12, _tmp$19]);
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _ok._0;
          } else {
            return _bind$13;
          }
          const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
          const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), [61]);
          let _tmp$21;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _tmp$21 = _ok._0;
          } else {
            return _bind$14;
          }
          const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$21, "fill", [0]);
          let _tmp$22;
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _tmp$22 = _ok._0;
          } else {
            return _bind$15;
          }
          const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$20, "stringify", [_tmp$22]);
          let _tmp$23;
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _tmp$23 = _ok._0;
          } else {
            return _bind$16;
          }
          const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_compare$5, [_tmp$23]);
          if (_bind$17.$tag === 1) {
            const _ok = _bind$17;
            _ok._0;
          } else {
            return _bind$17;
          }
          const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
          const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_rows$5, []);
          let _tmp$25;
          if (_bind$18.$tag === 1) {
            const _ok = _bind$18;
            _tmp$25 = _ok._0;
          } else {
            return _bind$18;
          }
          const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$24, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$25, "length"), 25]);
          if (_bind$19.$tag === 1) {
            const _ok = _bind$19;
            _ok._0;
          } else {
            return _bind$19;
          }
          const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
          const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_status$5, []);
          let _tmp$27;
          if (_bind$20.$tag === 1) {
            const _ok = _bind$20;
            _tmp$27 = _ok._0;
          } else {
            return _bind$20;
          }
          const _tmp$28 = _tmp$27;
          const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$14 = "1–25 of 61";
          const _p$15 = "";
          const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$26, "match", [_tmp$28, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$29, [_p$14, _p$15])]);
          if (_bind$21.$tag === 1) {
            const _ok = _bind$21;
            _ok._0;
          } else {
            return _bind$21;
          }
          const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_selects$2, []);
          let _tmp$30;
          if (_bind$22.$tag === 1) {
            const _ok = _bind$22;
            _tmp$30 = _ok._0;
          } else {
            return _bind$22;
          }
          const v_old = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$30, _M0FP36vectie14moondesk_2dweb6bridge4text(0));
          const _p$16 = "next";
          const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control$5, [_p$16]);
          let _tmp$31;
          if (_bind$23.$tag === 1) {
            const _ok = _bind$23;
            _tmp$31 = _ok._0;
          } else {
            return _bind$23;
          }
          const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$31, "click", []);
          if (_bind$24.$tag === 1) {
            const _ok = _bind$24;
            _ok._0;
          } else {
            return _bind$24;
          }
          const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
          const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_status$5, []);
          let _tmp$33;
          if (_bind$25.$tag === 1) {
            const _ok = _bind$25;
            _tmp$33 = _ok._0;
          } else {
            return _bind$25;
          }
          const _tmp$34 = _tmp$33;
          const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$17 = "26–50 of 61";
          const _p$18 = "";
          const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$32, "match", [_tmp$34, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$35, [_p$17, _p$18])]);
          if (_bind$26.$tag === 1) {
            const _ok = _bind$26;
            _ok._0;
          } else {
            return _bind$26;
          }
          const v_before = _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$5.val, "selectionStart"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$5.val, "selectionEnd")]);
          const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_old, "click", []);
          if (_bind$27.$tag === 1) {
            const _ok = _bind$27;
            _ok._0;
          } else {
            return _bind$27;
          }
          const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$5.val, "selectionStart"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$5.val, "selectionEnd")]), v_before]);
          if (_bind$28.$tag === 1) {
            const _ok = _bind$28;
            _ok._0;
          } else {
            return _bind$28;
          }
          const _p$19 = "next";
          const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control$5, [_p$19]);
          let _tmp$36;
          if (_bind$29.$tag === 1) {
            const _ok = _bind$29;
            _tmp$36 = _ok._0;
          } else {
            return _bind$29;
          }
          const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$36, "click", []);
          if (_bind$30.$tag === 1) {
            const _ok = _bind$30;
            _ok._0;
          } else {
            return _bind$30;
          }
          const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
          const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_rows$5, []);
          let _tmp$38;
          if (_bind$31.$tag === 1) {
            const _ok = _bind$31;
            _tmp$38 = _ok._0;
          } else {
            return _bind$31;
          }
          const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$37, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$38, "length"), 11]);
          if (_bind$32.$tag === 1) {
            const _ok = _bind$32;
            _ok._0;
          } else {
            return _bind$32;
          }
          const _tmp$39 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
          const _bind$33 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_status$5, []);
          let _tmp$40;
          if (_bind$33.$tag === 1) {
            const _ok = _bind$33;
            _tmp$40 = _ok._0;
          } else {
            return _bind$33;
          }
          const _tmp$41 = _tmp$40;
          const _tmp$42 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$20 = "51–61 of 61";
          const _p$21 = "";
          const _bind$34 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$39, "match", [_tmp$41, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$42, [_p$20, _p$21])]);
          if (_bind$34.$tag === 1) {
            const _ok = _bind$34;
            _ok._0;
          } else {
            return _bind$34;
          }
          const _tmp$43 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
          const _p$22 = "next";
          const _bind$35 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control$5, [_p$22]);
          let _tmp$44;
          if (_bind$35.$tag === 1) {
            const _ok = _bind$35;
            _tmp$44 = _ok._0;
          } else {
            return _bind$35;
          }
          const _bind$36 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$43, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$44, "disabled"), true]);
          if (_bind$36.$tag === 1) {
            const _ok = _bind$36;
            _ok._0;
          } else {
            return _bind$36;
          }
          const _bind$37 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_selects$2, []);
          let _tmp$45;
          if (_bind$37.$tag === 1) {
            const _ok = _bind$37;
            _tmp$45 = _ok._0;
          } else {
            return _bind$37;
          }
          const _tmp$46 = _tmp$45;
          const _p$23 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
          const _bind$38 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$46, "at", [_p$23]);
          let _tmp$47;
          if (_bind$38.$tag === 1) {
            const _ok = _bind$38;
            _tmp$47 = _ok._0;
          } else {
            return _bind$38;
          }
          const _bind$39 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$47, "click", []);
          if (_bind$39.$tag === 1) {
            const _ok = _bind$39;
            _ok._0;
          } else {
            return _bind$39;
          }
          const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
          const _bind$40 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$5.val, "value"), "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$5.val, "selectionStart"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$5.val, "selectionEnd")]);
          let _tmp$49;
          if (_bind$40.$tag === 1) {
            const _ok = _bind$40;
            _tmp$49 = _ok._0;
          } else {
            return _bind$40;
          }
          const _tmp$50 = _tmp$49;
          const _p$24 = "61";
          const _bind$41 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$48, "equal", [_tmp$50, _p$24]);
          if (_bind$41.$tag === 1) {
            const _ok = _bind$41;
            _ok._0;
          } else {
            return _bind$41;
          }
          const _p$25 = "download";
          const _bind$42 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control$5, [_p$25]);
          let _tmp$51;
          if (_bind$42.$tag === 1) {
            const _ok = _bind$42;
            _tmp$51 = _ok._0;
          } else {
            return _bind$42;
          }
          const _bind$43 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$51, "click", []);
          if (_bind$43.$tag === 1) {
            const _ok = _bind$43;
            _ok._0;
          } else {
            return _bind$43;
          }
          const _arg = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
          const _arg$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
          const _tmp$52 = v_downloads$5.val;
          const _p$26 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
          const _bind$44 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$52, "at", [_p$26]);
          let _tmp$53;
          if (_bind$44.$tag === 1) {
            const _ok = _bind$44;
            _tmp$53 = _ok._0;
          } else {
            return _bind$44;
          }
          const _bind$45 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$53, "blob"), "text", []);
          let _tmp$54;
          if (_bind$45.$tag === 1) {
            const _ok = _bind$45;
            _tmp$54 = _ok._0;
          } else {
            return _bind$45;
          }
          const _bind$46 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$54, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$47 = _M0FP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1978State__0(_cont_param, bindings$5, v_control$5, v_status$5, _arg, _arg$2));
              let _tmp$55;
              if (_bind$47.$tag === 1) {
                const _ok = _bind$47;
                _tmp$55 = _ok._0;
              } else {
                const _err$2 = _bind$47;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$56 = _tmp$55;
              if (_tmp$56.$tag === 1) {
                const _Some = _tmp$56;
                const _payload = _Some._0;
                _cont$6(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$6(_err);
          }, _err_cont$6);
          let _tmp$55;
          if (_bind$46.$tag === 1) {
            const _ok = _bind$46;
            _tmp$55 = _ok._0;
          } else {
            return _bind$46;
          }
          const _tmp$56 = _tmp$55;
          if (_tmp$56.$tag === 1) {
            const _Some = _tmp$56;
            const _payload = _Some._0;
            return _M0FP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1978State__0(_payload, bindings$5, v_control$5, v_status$5, _arg, _arg$2));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        });
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_t$5, "test", [_p$10, _p$11]);
        let _tmp$15;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$15 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$15, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$13 = _M0FP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs10initializeN16_2aasync__driverS900(new _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__4(_cont_param, bindings$5, v_t$5, v_downloads$5, v_emit$4, v_timers$5, v_revoked$5, v_source_inputs$5, v_fixture$5, v_reference$3, v_surface$4, v_editor$5, v_language$4, v_control$5, v_field$4, v_status$5, v_compare$5, v_rows$5, v_selects$2, v_reopen$4, _cont$5, _err_cont$5));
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
              _cont$5(_payload);
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
        let _tmp$16;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$16 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$17 = _tmp$16;
        if (_tmp$17.$tag === 1) {
          const _Some = _tmp$17;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__4(_payload, bindings$5, v_t$5, v_downloads$5, v_emit$4, v_timers$5, v_revoked$5, v_source_inputs$5, v_fixture$5, v_reference$3, v_surface$4, v_editor$5, v_language$4, v_control$5, v_field$4, v_status$5, v_compare$5, v_rows$5, v_selects$2, v_reopen$4, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._22;
        const _cont$6 = _State_6._21;
        const v_reopen$5 = _State_6._20;
        const v_selects$3 = _State_6._19;
        const v_rows$6 = _State_6._18;
        const v_compare$6 = _State_6._17;
        const v_input = _State_6._16;
        const v_status$6 = _State_6._15;
        const v_field$5 = _State_6._14;
        const v_control$6 = _State_6._13;
        const v_language$5 = _State_6._12;
        const v_editor$6 = _State_6._11;
        const v_surface$5 = _State_6._10;
        const v_reference$4 = _State_6._9;
        const v_fixture$6 = _State_6._8;
        const v_source_inputs$6 = _State_6._7;
        const v_revoked$6 = _State_6._6;
        const v_timers$6 = _State_6._5;
        const v_emit$5 = _State_6._4;
        const v_downloads$6 = _State_6._3;
        const v_t$6 = _State_6._2;
        const bindings$6 = _State_6._1;
        const _p$12 = "invalid or ambiguous inputs yield recoverable errors and never a partial export";
        const _p$13 = () => {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen$5, []);
          const _p$14 = "{\"bad\":}";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_compare$6, [_p$14]);
          const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert");
          const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_status$6, []);
          const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$15 = "Reference JSON:.*offset";
          const _p$16 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$18, "match", [_tmp$19, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$20, [_p$15, _p$16])]);
          const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert");
          const _p$17 = "download";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$21, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$6, [_p$17]), "disabled"), true]);
          const _p$18 = "{\"x\":1,\"x\":2}";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_compare$6, [_p$18]);
          const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert");
          const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_status$6, []);
          const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$19 = "duplicate object member";
          const _p$20 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$22, "match", [_tmp$23, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$24, [_p$19, _p$20])]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_compare$6, []);
          const _tmp$25 = v_editor$6.val;
          const _p$21 = "{";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$25, "value", _p$21);
          const _tmp$26 = v_emit$5.val;
          const _p$22 = "input";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$26, [_p$22, v_editor$6.val]);
          const _p$23 = "run";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$6, [_p$23]), "click", []);
          const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert");
          const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_status$6, []);
          const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$24 = "Current draft:";
          const _p$25 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$27, "match", [_tmp$28, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$29, [_p$24, _p$25])]);
          const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert");
          const _p$26 = "download";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$30, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$6, [_p$26]), "disabled"), true]);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_editor$6.val, "value", v_fixture$6);
          const _tmp$31 = v_emit$5.val;
          const _p$27 = "input";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$31, [_p$27, v_editor$6.val]);
          const _p$28 = "run";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$6, [_p$28]), "click", []);
          const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert");
          const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_status$6, []);
          const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$29 = "2 added, 1 removed, 3 changed";
          const _p$30 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$32, "match", [_tmp$33, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$34, [_p$29, _p$30])]);
          const _p$31 = " ";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_input, [_M0FP36vectie14moondesk_2dweb6bridge4call(_p$31, "repeat", [120001])]);
          const _p$32 = "run";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$6, [_p$32]), "click", []);
          const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert");
          const _tmp$36 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_status$6, []);
          const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$33 = "120,000";
          const _p$34 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$35, "match", [_tmp$36, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$37, [_p$33, _p$34])]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_rows$6, []), "length"), 0]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$6.val, "value"), v_fixture$6]);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_t$6, "test", [_p$12, _p$13]);
        let _tmp$18;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$18 = _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$18, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$15 = _M0FP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs10initializeN16_2aasync__driverS900(new _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__5(_cont_param, bindings$6, v_t$6, v_downloads$6, v_emit$5, v_timers$6, v_revoked$6, v_source_inputs$6, v_fixture$6, v_reference$4, v_surface$5, v_editor$6, v_language$5, v_control$6, v_field$5, v_status$6, v_compare$6, v_rows$6, v_selects$3, v_reopen$5, _cont$6, _err_cont$6));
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
              _cont$6(_payload);
              return;
            }
          }
          _err_cont$6(_err);
        }, _err_cont$6);
        let _tmp$19;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$19 = _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$20 = _tmp$19;
        if (_tmp$20.$tag === 1) {
          const _Some = _tmp$20;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__5(_payload, bindings$6, v_t$6, v_downloads$6, v_emit$5, v_timers$6, v_revoked$6, v_source_inputs$6, v_fixture$6, v_reference$4, v_surface$5, v_editor$6, v_language$5, v_control$6, v_field$5, v_status$6, v_compare$6, v_rows$6, v_selects$3, v_reopen$5, _cont$6, _err_cont$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 7: {
        const _State_7 = _state$2;
        const _err_cont$7 = _State_7._22;
        const _cont$7 = _State_7._21;
        const v_reopen$6 = _State_7._20;
        const v_selects$4 = _State_7._19;
        const v_rows$7 = _State_7._18;
        const v_compare$7 = _State_7._17;
        const v_input$2 = _State_7._16;
        const v_status$7 = _State_7._15;
        const v_field$6 = _State_7._14;
        const v_control$7 = _State_7._13;
        const v_language$6 = _State_7._12;
        const v_editor$7 = _State_7._11;
        const v_surface$6 = _State_7._10;
        const v_reference$5 = _State_7._9;
        const v_fixture$7 = _State_7._8;
        const v_source_inputs$7 = _State_7._7;
        const v_revoked$7 = _State_7._6;
        const v_timers$7 = _State_7._5;
        const v_emit$6 = _State_7._4;
        const v_downloads$7 = _State_7._3;
        const v_t$7 = _State_7._2;
        const bindings$7 = _State_7._1;
        const _p$14 = "draft changes discard stale reports but retain reference for another comparison";
        const _p$15 = () => {
          const v_old = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_selects$4, []), _M0FP36vectie14moondesk_2dweb6bridge4text(0));
          const _tmp$21 = v_editor$7.val;
          const _p$16 = "\"paid\"";
          const _p$17 = "\"premium\"";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$21, "value", _M0FP36vectie14moondesk_2dweb6bridge4call(v_fixture$7, "replace", [_p$16, _p$17]));
          const _tmp$22 = v_emit$6.val;
          const _p$18 = "input";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$22, [_p$18, v_editor$7.val]);
          const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$7, "assert");
          const _p$19 = "reference";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$23, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$6, [_p$19]), "value"), v_reference$5]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$7, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_rows$7, []), "length"), 0]);
          const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$7, "assert");
          const _p$20 = "download";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$24, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$7, [_p$20]), "disabled"), true]);
          const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$7, "assert");
          const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_status$7, []);
          const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$21 = "Draft or editor availability changed";
          const _p$22 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$25, "match", [_tmp$26, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$27, [_p$21, _p$22])]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_old, "click", []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$7, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_rows$7, []), "length"), 0]);
          const _p$23 = "run";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$7, [_p$23]), "click", []);
          const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$7, "assert");
          const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_rows$7, []), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "children"), _M0FP36vectie14moondesk_2dweb6bridge4text(2)), "textContent");
          const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$24 = "premium";
          const _p$25 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$28, "match", [_tmp$29, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$30, [_p$24, _p$25])]);
          const v_before = _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$7.val, "selectionStart"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$7.val, "selectionEnd")]);
          const _tmp$31 = v_editor$7.val;
          const _p$26 = " ";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$31, "value", _M0FP36vectie14moondesk_2dweb6bridge3add(_p$26, _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$7.val, "value")));
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_selects$4, []), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "click", []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$7, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$7.val, "selectionStart"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$7.val, "selectionEnd")]), v_before]);
          const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$7, "assert");
          const _p$27 = "download";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$32, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$7, [_p$27]), "disabled"), true]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$7, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_rows$7, []), "length"), 0]);
          const _p$28 = "run";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$7, [_p$28]), "click", []);
          const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$7, "assert");
          const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_status$7, []);
          const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$29 = "6";
          const _p$30 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$33, "match", [_tmp$34, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$35, [_p$29, _p$30])]);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_t$7, "test", [_p$14, _p$15]);
        let _tmp$21;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$21 = _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$21, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$17 = _M0FP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs10initializeN16_2aasync__driverS900(new _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__6(_cont_param, bindings$7, v_t$7, v_downloads$7, v_emit$6, v_timers$7, v_revoked$7, v_source_inputs$7, v_fixture$7, v_reference$5, v_surface$6, v_editor$7, v_language$6, v_control$7, v_field$6, v_status$7, v_input$2, v_compare$7, v_rows$7, v_selects$4, v_reopen$6, _cont$7, _err_cont$7));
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
              _cont$7(_payload);
              return;
            }
          }
          _err_cont$7(_err);
        }, _err_cont$7);
        let _tmp$22;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$22 = _ok._0;
        } else {
          return _bind$16;
        }
        const _tmp$23 = _tmp$22;
        if (_tmp$23.$tag === 1) {
          const _Some = _tmp$23;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__6(_payload, bindings$7, v_t$7, v_downloads$7, v_emit$6, v_timers$7, v_revoked$7, v_source_inputs$7, v_fixture$7, v_reference$5, v_surface$6, v_editor$7, v_language$6, v_control$7, v_field$6, v_status$7, v_input$2, v_compare$7, v_rows$7, v_selects$4, v_reopen$6, _cont$7, _err_cont$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      default: {
        const _State_8 = _state$2;
        const _err_cont$8 = _State_8._22;
        const _cont$8 = _State_8._21;
        const v_reopen$7 = _State_8._20;
        const v_selects$5 = _State_8._19;
        const v_rows$8 = _State_8._18;
        const v_compare$8 = _State_8._17;
        const v_input$3 = _State_8._16;
        const v_status$8 = _State_8._15;
        const v_field$7 = _State_8._14;
        const v_control$8 = _State_8._13;
        const v_language$7 = _State_8._12;
        const v_editor$8 = _State_8._11;
        const v_surface$7 = _State_8._10;
        const v_reference$6 = _State_8._9;
        const v_fixture$8 = _State_8._8;
        const v_source_inputs$8 = _State_8._7;
        const v_revoked$8 = _State_8._6;
        const v_timers$8 = _State_8._5;
        const v_emit$7 = _State_8._4;
        const v_downloads$8 = _State_8._3;
        const v_t$8 = _State_8._2;
        const bindings$8 = _State_8._1;
        const _p$16 = "reference edits invalidate reports, including a silent textarea change";
        const _p$17 = () => {
          const _p$18 = "{}";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_input$3, [_p$18]);
          const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "assert");
          const _p$19 = "download";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$24, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$8, [_p$19]), "disabled"), true]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_rows$8, []), "length"), 0]);
          const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "assert");
          const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_status$8, []);
          const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$20 = "Reference changed";
          const _p$21 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$25, "match", [_tmp$26, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$27, [_p$20, _p$21])]);
          const _p$22 = "run";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$8, [_p$22]), "click", []);
          const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "assert");
          const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_status$8, []);
          const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$23 = "4 added";
          const _p$24 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$28, "match", [_tmp$29, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$30, [_p$23, _p$24])]);
          const _p$25 = "reference";
          const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$7, [_p$25]);
          const _p$26 = "[]";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$31, "value", _p$26);
          const v_count = _M0FP36vectie14moondesk_2dweb6bridge3get(v_downloads$8.val, "length");
          const _p$27 = "download";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$8, [_p$27]), "click", []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_downloads$8.val, "length"), v_count]);
          const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "assert");
          const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_status$8, []);
          const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$28 = "Reference changed";
          const _p$29 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$32, "match", [_tmp$33, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$34, [_p$28, _p$29])]);
          const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "assert");
          const _p$30 = "download";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$35, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$8, [_p$30]), "disabled"), true]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_compare$8, []);
          const _tmp$36 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "assert");
          const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_status$8, []);
          const _tmp$38 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$31 = "2 added, 1 removed, 3 changed";
          const _p$32 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$36, "match", [_tmp$37, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$38, [_p$31, _p$32])]);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_t$8, "test", [_p$16, _p$17]);
        let _tmp$24;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$24 = _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$24, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$19 = _M0FP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs10initializeN16_2aasync__driverS900(new _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__7(_cont_param, bindings$8, v_t$8, v_downloads$8, v_emit$7, v_timers$8, v_revoked$8, v_source_inputs$8, v_fixture$8, v_reference$6, v_surface$7, v_editor$8, v_language$7, v_control$8, v_field$7, v_status$8, v_input$3, v_compare$8, v_rows$8, v_selects$5, v_reopen$7, _cont$8, _err_cont$8));
            let _bind$20;
            if (_bind$19.$tag === 1) {
              const _ok = _bind$19;
              _bind$20 = _ok._0;
            } else {
              const _err$2 = _bind$19;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$20 === undefined) {
              return;
            } else {
              const _Some = _bind$20;
              const _payload = _Some;
              _cont$8(_payload);
              return;
            }
          }
          _err_cont$8(_err);
        }, _err_cont$8);
        let _tmp$25;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$25 = _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$26 = _tmp$25;
        if (_tmp$26.$tag === 1) {
          const _Some = _tmp$26;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__7(_payload, bindings$8, v_t$8, v_downloads$8, v_emit$7, v_timers$8, v_revoked$8, v_source_inputs$8, v_fixture$8, v_reference$6, v_surface$7, v_editor$8, v_language$7, v_control$8, v_field$7, v_status$8, v_input$3, v_compare$8, v_rows$8, v_selects$5, v_reopen$7, _cont$8, _err_cont$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs10initializeN16_2aasync__driverS901(_state) {
  const _State_0 = _state;
  const _arg = _State_0._7;
  const v_status = _State_0._6;
  const v_editor = _State_0._5;
  const v_surface = _State_0._4;
  const v_fixture = _State_0._3;
  const v_source_inputs = _State_0._2;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "parse", [_cont_param]);
  let v_report;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    v_report = _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_report, "counts"), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "added", _1: 2 }, { _0: "removed", _1: 1 }, { _0: "changed", _1: 3 }, { _0: "total", _1: 6 }], 4))]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_report, "source"), "path");
  const _p$2 = "current.json";
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "equal", [_tmp$3, _p$2]);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_report, "source"), "workspaceId");
  const _p$3 = "book";
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "equal", [_tmp$5, _p$3]);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_report, "changes"), _M0FP36vectie14moondesk_2dweb6bridge4text(3)), "after"), "json");
  const _p$4 = "{\"sku\": \"003\", \"amount\": 3}";
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "equal", [_tmp$7, _p$4]);
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _ok._0;
  } else {
    return _bind$7;
  }
  const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_status, []);
  let _tmp$9;
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _tmp$9 = _ok._0;
  } else {
    return _bind$8;
  }
  const _tmp$10 = _tmp$9;
  const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
  const _p$5 = "download requested";
  const _p$6 = "";
  const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "match", [_tmp$10, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$11, [_p$5, _p$6])]);
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _ok._0;
  } else {
    return _bind$9;
  }
  const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs, "length"), 0]);
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _ok._0;
  } else {
    return _bind$10;
  }
  const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "value"), v_fixture]);
  if (_bind$11.$tag === 1) {
    const _ok = _bind$11;
    _ok._0;
  } else {
    return _bind$11;
  }
  const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_surface.val, "dataset"), "sourceRuntimeDirty"), _M0FP36vectie14moondesk_2dweb6bridge7missing]);
  if (_bind$12.$tag === 1) {
    const _ok = _bind$12;
    _ok._0;
  } else {
    return _bind$12;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs10initialize(bindings) {
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$2 = "installed source editor compares reference JSON, inspects changes and exports a read-only report";
  const _p$3 = (v_t) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_blobs = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_downloads = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_emit = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_dataset_key = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v__element = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v__input = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v__button = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v__textarea = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
    let v_listeners;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_listeners = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
    let _tmp$3;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$3 = _ok._0;
    } else {
      return _bind$4;
    }
    v_blobs.val = _tmp$3;
    v_downloads.val = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const v_timers = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const v_revoked = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const v_source_inputs = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const v_active_surface = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _p$4 = (v_type, v_target, arg_2) => {
      const v_rest = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_2, () => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
      const _p$5 = "input";
      const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_type, _p$5);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$6, () => {
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "dataset"), "testid");
        const _p$7 = "source-editor-input";
        const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$7);
        return _p$8;
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_source_inputs, "push", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "value")]);
      }
      const object_760 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_760, "target", v_target);
      const _p$7 = "";
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_760, "key", _p$7);
      const _p$8 = () => {
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_760, "prevented", true);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_760, "preventDefault", _p$8);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_760, v_rest]);
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(v_listeners, "get", [v_type]), () => _M0FP36vectie14moondesk_2dweb6bridge4list([])));
      const _bind$6 = _bind$5.len;
      const _bind$7 = _bind$5.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$6) {
          const item_834 = _bind$7[_];
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(item_834, [object_760]);
          _tmp$4 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return object_760;
    };
    v_emit.val = _p$4;
    const _p$5 = (v_key) => {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$6 = "^data-";
      const _p$7 = "";
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$6, _p$7]);
      const _p$8 = "";
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_key, "replace", [_tmp$5, _p$8]);
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$9 = "-([a-z])";
      const _p$10 = "g";
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$7, [_p$9, _p$10]);
      const _p$11 = (_v__, v_x) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_x, "toUpperCase", []);
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "replace", [_tmp$8, _p$11]);
    };
    v_dataset_key.val = _p$5;
    v__element.val = _M0FP36vectie14moondesk_2dweb6bridge7factory((arguments$$) => {
      const instance_1008 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "create", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "prototype")]);
      const _p$6 = (v_key, v_value) => {
        _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_1008, "attrs"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_key), v_value);
        const _p$7 = "data-";
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_key, "startsWith", [_p$7]))) {
          _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_1008, "dataset"), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_dataset_key.val, [v_key])), v_value);
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1008, "setAttribute", _p$6);
      const _p$7 = (v_key) => {
        _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_1008, "attrs"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_key));
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1008, "removeAttribute", _p$7);
      const _p$8 = (v_nodes) => {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_nodes);
        const _bind$6 = _bind$5.len;
        const _bind$7 = _bind$5.buf;
        let _tmp$4 = 0;
        while (true) {
          const _ = _tmp$4;
          if (_ < _bind$6) {
            const item_1498 = _bind$7[_];
            _M0FP36vectie14moondesk_2dweb6bridge3put(item_1498, "parentElement", instance_1008);
            _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_1008, "children"), "push", [item_1498]);
            _tmp$4 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1008, "append", _M0FP36vectie14moondesk_2dweb6bridge8variadic(_p$8));
      const _p$9 = (v_nodes) => {
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1008, "children", _M0FP36vectie14moondesk_2dweb6bridge4list([]));
        _M0FP36vectie14moondesk_2dweb6bridge4call(instance_1008, "append", _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_nodes])]));
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1008, "replaceChildren", _M0FP36vectie14moondesk_2dweb6bridge8variadic(_p$9));
      const _p$10 = () => {
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(instance_1008, "parentElement");
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_1008, "parentElement"), "children");
        const _p$11 = (v_child) => {
          const _p$12 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_child, instance_1008);
          return _p$12;
        };
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$4, "children", _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "filter", [_p$11]));
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1008, "isConnected", false);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1008, "remove", _p$10);
      const _p$11 = (v_selector) => {
        const _p$12 = ".source-editor";
        const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_selector, _p$12);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$13)) {
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(instance_1008, "className");
          const _p$14 = "source-editor";
          const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$14);
          return _p$15;
        }
        const _p$14 = "code";
        const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_selector, _p$14);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$15)) {
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(instance_1008, "tagName");
          const _p$16 = "code";
          const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$16);
          return _p$17;
        }
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$16 = "^\\[([^=\\]]+)(?:=\"([^\"]*)\")?\\]$";
        const _p$17 = "";
        const v_match = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$16, _p$17]), "exec", [v_selector]);
        const _p$18 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_match);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$18)) {
          return false;
        }
        let v_value;
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_match, _M0FP36vectie14moondesk_2dweb6bridge4text(1));
        const _p$19 = "data-";
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "startsWith", [_p$19]))) {
          v_value = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_1008, "dataset"), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_dataset_key.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_match, _M0FP36vectie14moondesk_2dweb6bridge4text(1))])));
        } else {
          v_value = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_1008, "attrs"), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_match, _M0FP36vectie14moondesk_2dweb6bridge4text(1))));
        }
        const _p$20 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_value, _M0FP36vectie14moondesk_2dweb6bridge7missing);
        return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$20, () => {
          const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_match, _M0FP36vectie14moondesk_2dweb6bridge4text(2)), _M0FP36vectie14moondesk_2dweb6bridge7missing);
          return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$21, () => {
            const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_value, _M0FP36vectie14moondesk_2dweb6bridge3get(v_match, _M0FP36vectie14moondesk_2dweb6bridge4text(2)));
            return _p$22;
          });
        });
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1008, "matches", _p$11);
      const _p$12 = (v_selector) => _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(instance_1008, "matches", [v_selector])) ? instance_1008 : _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_1008, "parentElement"), "closest", [v_selector]), () => _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1008, "closest", _p$12);
      const _p$13 = (v_selector) => {
        const _p$14 = " ";
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_selector, "includes", [_p$14]))) {
          const _p$15 = " ";
          const group_2443 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_selector, "split", [_p$15]);
          const v_first = _M0FP36vectie14moondesk_2dweb6bridge3get(group_2443, "0");
          const v_second = _M0FP36vectie14moondesk_2dweb6bridge3get(group_2443, "1");
          return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge4call(instance_1008, "querySelector", [v_first]), "querySelectorAll", [v_second]), () => _M0FP36vectie14moondesk_2dweb6bridge4list([]));
        }
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(instance_1008, "children");
        const _p$15 = (v_child) => _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_child, "matches", [v_selector])) ? _M0FP36vectie14moondesk_2dweb6bridge4list([v_child]) : _M0FP36vectie14moondesk_2dweb6bridge4list([])]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_child, "querySelectorAll", [v_selector])])]));
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "flatMap", [_p$15]);
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1008, "querySelectorAll", _p$13);
      const _p$14 = (v_selector) => _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(instance_1008, "querySelectorAll", [v_selector]), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), () => _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1008, "querySelector", _p$14);
      const _p$15 = () => {
        _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "activeElement", instance_1008);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1008, "focus", _p$15);
      const _p$16 = () => {
        const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_1008, "disabled"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$17)) {
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(instance_1008, "tagName");
          const _p$18 = "a";
          const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$18);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$19)) {
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_downloads.val, "push", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(instance_1008, "download") }, { _0: "blob", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(v_blobs.val, "get", [_M0FP36vectie14moondesk_2dweb6bridge3get(instance_1008, "href")]) }], 2))]);
          } else {
            const _tmp$5 = v_emit.val;
            const _p$20 = "click";
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_p$20, instance_1008]);
          }
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1008, "click", _p$16);
      const _p$17 = (v_event) => {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_emit.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "type"), instance_1008]);
        return true;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1008, "dispatchEvent", _p$17);
      const _p$18 = (arg_0) => {
        const v_tag = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => {
          const _p$19 = "div";
          return _p$19;
        });
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1008, "tagName", v_tag);
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1008, "dataset", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1008, "children", _M0FP36vectie14moondesk_2dweb6bridge4list([]));
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1008, "attrs", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1008, "style", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
        const _p$19 = "";
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1008, "textContent", _p$19);
        const _p$20 = "";
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1008, "className", _p$20);
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1008, "disabled", false);
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1008, "isConnected", true);
        const _p$21 = () => _M0FP36vectie14moondesk_2dweb6bridge7missing;
        const _tmp$4 = { _0: "toggle", _1: _p$21 };
        const _p$22 = () => _M0FP36vectie14moondesk_2dweb6bridge7missing;
        const _tmp$5 = { _0: "add", _1: _p$22 };
        const _p$23 = () => _M0FP36vectie14moondesk_2dweb6bridge7missing;
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1008, "classList", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, { _0: "remove", _1: _p$23 }], 3)));
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_p$18, arguments$$);
      return instance_1008;
    }, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    v__input.val = _M0FP36vectie14moondesk_2dweb6bridge15factory_2einner((arguments$$) => {
      const _tmp$4 = v__element.val;
      const _p$6 = () => {
        const _p$7 = "input";
        return _M0FP36vectie14moondesk_2dweb6bridge4list([_p$7]);
      };
      const instance_3042 = _M0FP36vectie14moondesk_2dweb6bridge17inherit__instance(_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_p$6, arguments$$));
      const _p$7 = () => {
        const _p$8 = "";
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3042, "value", _p$8);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_p$7, arguments$$);
      return instance_3042;
    }, v__element.val);
    v__button.val = _M0FP36vectie14moondesk_2dweb6bridge15factory_2einner((arguments$$) => {
      const _tmp$4 = v__element.val;
      const _p$6 = () => {
        const _p$7 = "button";
        return _M0FP36vectie14moondesk_2dweb6bridge4list([_p$7]);
      };
      const instance_3126 = _M0FP36vectie14moondesk_2dweb6bridge17inherit__instance(_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_p$6, arguments$$));
      const _p$7 = () => _M0FP36vectie14moondesk_2dweb6bridge7missing;
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_p$7, arguments$$);
      return instance_3126;
    }, v__element.val);
    v__textarea.val = _M0FP36vectie14moondesk_2dweb6bridge15factory_2einner((arguments$$) => {
      const _tmp$4 = v__element.val;
      const _p$6 = () => {
        const _p$7 = "textarea";
        return _M0FP36vectie14moondesk_2dweb6bridge4list([_p$7]);
      };
      const instance_3195 = _M0FP36vectie14moondesk_2dweb6bridge17inherit__instance(_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_p$6, arguments$$));
      const _p$7 = (v_value, v_start, v_end) => {
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3195, "value", _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_3195, "value"), "slice", [0, v_start]), v_value), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_3195, "value"), "slice", [v_end])));
        _M0FP36vectie14moondesk_2dweb6bridge4call(instance_3195, "setSelectionRange", [v_start, _M0FP36vectie14moondesk_2dweb6bridge3add(v_start, _M0FP36vectie14moondesk_2dweb6bridge3get(v_value, "length"))]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3195, "setRangeText", _p$7);
      const _p$8 = (v_start, v_end, arg_2) => {
        const v_direction = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_2, () => {
          const _p$9 = "none";
          return _p$9;
        });
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3195, "selectionStart", v_start);
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3195, "selectionEnd", v_end);
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3195, "selectionDirection", v_direction);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3195, "setSelectionRange", _p$8);
      const _p$9 = () => {
        const _p$10 = "";
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3195, "value", _p$10);
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3195, "selectionStart", 1);
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3195, "selectionEnd", 4);
        const _p$11 = "backward";
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3195, "selectionDirection", _p$11);
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3195, "scrollTop", 12);
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3195, "scrollLeft", 7);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_p$9, arguments$$);
      return instance_3195;
    }, v__element.val);
    const _p$6 = "Element";
    const _p$7 = "HTMLElement";
    const _p$8 = "HTMLInputElement";
    const _p$9 = "HTMLButtonElement";
    const _p$10 = "HTMLTextAreaElement";
    const _p$11 = "getComputedStyle";
    const _p$12 = "requestAnimationFrame";
    const _p$13 = "MutationObserver";
    const _p$14 = "document";
    const _p$15 = "setTimeout";
    const v_globals = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$6, _p$7, _p$8, _p$9, _p$10, _p$11, _p$12, _p$13, _p$14, _p$15]);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _p$16 = (v_name) => _M0FP36vectie14moondesk_2dweb6bridge4list([v_name, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_name))]);
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_globals, "map", [_p$16]);
    let _tmp$5;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$5 = _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "fromEntries", [_tmp$5]);
    let v_original;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      v_original = _ok._0;
    } else {
      return _bind$6;
    }
    const v_original_create = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), "createObjectURL");
    const v_original_revoke = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), "revokeObjectURL");
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("globalThis");
    const _tmp$8 = { _0: "Element", _1: v__element.val };
    const _tmp$9 = { _0: "HTMLElement", _1: v__element.val };
    const _tmp$10 = { _0: "HTMLInputElement", _1: v__input.val };
    const _tmp$11 = { _0: "HTMLButtonElement", _1: v__button.val };
    const _tmp$12 = { _0: "HTMLTextAreaElement", _1: v__textarea.val };
    const _p$17 = () => {
      const _p$18 = "20px";
      return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "lineHeight", _1: _p$18 }], 1));
    };
    const _tmp$13 = { _0: "getComputedStyle", _1: _p$17 };
    const _p$18 = (v_fn) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_fn, []);
    const _tmp$14 = { _0: "requestAnimationFrame", _1: _p$18 };
    const _tmp$15 = { _0: "MutationObserver", _1: _M0FP36vectie14moondesk_2dweb6bridge7factory((_discard_) => {
      const instance_4349 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "create", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "prototype")]);
      const _p$19 = () => _M0FP36vectie14moondesk_2dweb6bridge7missing;
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_4349, "observe", _p$19);
      return instance_4349;
    }, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__) };
    const _p$19 = (v_fn) => {
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_timers, "push", [v_fn]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "assign", [_tmp$7, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, _tmp$14, _tmp$15, { _0: "setTimeout", _1: _p$19 }], 9))]);
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _ok._0;
    } else {
      return _bind$7;
    }
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge6global("URL");
    const _p$20 = (v_blob) => {
      const _p$21 = `blob:test-${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_blobs.val, "size"))}`;
      const v_key = _p$21;
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_blobs.val, "set", [v_key, v_blob]);
      return v_key;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$16, "createObjectURL", _p$20);
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge6global("URL");
    const _p$21 = (v_key) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_revoked, "push", [v_key]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$17, "revokeObjectURL", _p$21);
    const _p$22 = (v_tag) => {
      const _p$23 = "input";
      const _p$24 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_tag, _p$23);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$24)) {
        return _M0FP36vectie14moondesk_2dweb6bridge9construct(v__input.val, []);
      } else {
        const _p$25 = "button";
        const _p$26 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_tag, _p$25);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$26)) {
          return _M0FP36vectie14moondesk_2dweb6bridge9construct(v__button.val, []);
        } else {
          const _p$27 = "textarea";
          const _p$28 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_tag, _p$27);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$28)) {
            return _M0FP36vectie14moondesk_2dweb6bridge9construct(v__textarea.val, []);
          } else {
            return _M0FP36vectie14moondesk_2dweb6bridge9construct(v__element.val, [v_tag]);
          }
        }
      }
    };
    const v_element = _p$22;
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge6global("globalThis");
    const _tmp$19 = v__element.val;
    const _p$23 = "body";
    const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$19, [_p$23]);
    let _tmp$20;
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      _tmp$20 = _ok._0;
    } else {
      return _bind$8;
    }
    const _tmp$21 = { _0: "body", _1: _tmp$20 };
    const _tmp$22 = { _0: "activeElement", _1: _M0FP36vectie14moondesk_2dweb6bridge11null__value };
    const _p$24 = () => v_active_surface.val;
    const _tmp$23 = { _0: "getElementById", _1: _p$24 };
    const _p$25 = (v_type, v_fn) => {
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_listeners, "set", [v_type, _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(v_listeners, "get", [v_type]), () => _M0FP36vectie14moondesk_2dweb6bridge4list([]))]), _M0FP36vectie14moondesk_2dweb6bridge4list([v_fn])]))]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$24 = { _0: "addEventListener", _1: _p$25 };
    const _tmp$25 = { _0: "createElement", _1: v_element };
    const _p$26 = (v_selector) => _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge10method__if(v_active_surface.val, "querySelectorAll", [v_selector]), () => _M0FP36vectie14moondesk_2dweb6bridge4list([]));
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$18, "document", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$21, _tmp$22, _tmp$23, _tmp$24, _tmp$25, { _0: "querySelectorAll", _1: _p$26 }], 6)));
    const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "readFileSync");
    const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge6global("URL");
    const _p$27 = "../../docs/samples/json-comparison/current.json";
    const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$27, [_p$27, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "meta"), "url")]);
    let _tmp$28;
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      _tmp$28 = _ok._0;
    } else {
      return _bind$9;
    }
    const _tmp$29 = _tmp$28;
    const _p$28 = "utf8";
    const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$26, [_tmp$29, _p$28]);
    let v_fixture;
    if (_bind$10.$tag === 1) {
      const _ok = _bind$10;
      v_fixture = _ok._0;
    } else {
      return _bind$10;
    }
    const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "readFileSync");
    const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge6global("URL");
    const _p$29 = "../../docs/samples/json-comparison/reference.json";
    const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$31, [_p$29, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "meta"), "url")]);
    let _tmp$32;
    if (_bind$11.$tag === 1) {
      const _ok = _bind$11;
      _tmp$32 = _ok._0;
    } else {
      return _bind$11;
    }
    const _tmp$33 = _tmp$32;
    const _p$30 = "utf8";
    const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$30, [_tmp$33, _p$30]);
    let v_reference;
    if (_bind$12.$tag === 1) {
      const _ok = _bind$12;
      v_reference = _ok._0;
    } else {
      return _bind$12;
    }
    const _p$31 = (arg_0, arg_1) => {
      const v_path = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => {
        const _p$32 = "current.json";
        return _p$32;
      });
      const v_text = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => v_fixture);
      const v_surface = _M0FP36vectie14moondesk_2dweb6bridge9construct(v__element.val, []);
      const _p$32 = "source-editor";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_surface, "className", _p$32);
      const _p$33 = "source-editor";
      const _tmp$34 = { _0: "testid", _1: _p$33 };
      const _tmp$35 = { _0: "sourcePath", _1: v_path };
      const _p$34 = "book";
      const _tmp$36 = { _0: "workspaceId", _1: _p$34 };
      const _p$35 = "false";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_surface, "dataset", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$34, _tmp$35, _tmp$36, { _0: "sourceDirty", _1: _p$35 }], 4)));
      const _p$36 = (v_tag, v_id) => {
        const v_item = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_element, [v_tag]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "dataset"), "testid", v_id);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_surface, "append", [v_item]);
        return v_item;
      };
      const v_node = _p$36;
      const _p$37 = "textarea";
      const _p$38 = "source-editor-input";
      const v_editor = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_node, [_p$37, _p$38]);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_editor, "value", v_text);
      const _p$39 = "pre";
      const _p$40 = "source-highlight";
      const v_highlight = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_node, [_p$39, _p$40]);
      const _tmp$37 = v__element.val;
      const _p$41 = "code";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_highlight, "append", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$37, [_p$41])]);
      const _p$42 = "div";
      const _p$43 = "source-completions";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_node, [_p$42, _p$43]);
      const _p$44 = "div";
      const _p$45 = "source-local-diagnostics";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_node, [_p$44, _p$45]);
      const _p$46 = "div";
      const _p$47 = "source-semantic-results";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_node, [_p$46, _p$47]);
      const _p$48 = "span";
      const _p$49 = "source-language";
      const v_language = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_node, [_p$48, _p$49]);
      const _p$50 = "JSON";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_language, "textContent", _p$50);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "body"), "append", [v_surface]);
      v_active_surface.val = v_surface;
      v_active_surface.val;
      return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "surface", _1: v_surface }, { _0: "editor", _1: v_editor }, { _0: "language", _1: v_language }], 3));
    };
    const v_open = _p$31;
    const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_open, []);
      let group_6126;
      if (_bind$14.$tag === 1) {
        const _ok = _bind$14;
        group_6126 = _ok._0;
      } else {
        return _bind$14;
      }
      const v_surface = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge3get(group_6126, "surface"));
      const v_editor = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge3get(group_6126, "editor"));
      const v_language = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge3get(group_6126, "language"));
      const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "installSourceEditorRuntime"), []);
      if (_bind$15.$tag === 1) {
        const _ok = _bind$15;
        _ok._0;
      } else {
        return _bind$15;
      }
      const _p$32 = (v_name) => {
        const _tmp$34 = v_active_surface.val;
        const _p$33 = `[data-action=\"source-json-compare-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_name)}\"]`;
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$34, "querySelector", [_p$33]);
      };
      const v_control = _p$32;
      const _p$33 = (v_name) => {
        const _tmp$34 = v_active_surface.val;
        const _p$34 = `[data-json-compare-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_name)}]`;
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$34, "querySelector", [_p$34]);
      };
      const v_field = _p$33;
      const _p$34 = () => {
        const _p$35 = "status";
        return _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field, [_p$35]), "textContent");
      };
      const v_status = _p$34;
      const _p$35 = (v_value) => {
        const _p$36 = "reference";
        _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field, [_p$36]), "value", v_value);
        const _tmp$34 = v_emit.val;
        const _p$37 = "input";
        const _p$38 = "reference";
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$34, [_p$37, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field, [_p$38])]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      const v_input = _p$35;
      const _p$36 = (arg_0) => {
        const v_value = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => v_reference);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_input, [v_value]);
        const _p$37 = "run";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control, [_p$37]), "click", []);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      const v_compare = _p$36;
      const _p$37 = () => {
        const _p$38 = "results";
        return _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field, [_p$38]), "children");
      };
      const v_rows = _p$37;
      const _p$38 = () => {
        const _p$39 = "results";
        const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field, [_p$39]);
        const _p$40 = "[data-action=\"source-json-compare-select\"]";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$34, "querySelectorAll", [_p$40]);
      };
      const v_selects = _p$38;
      const _p$39 = (arg_0, arg_1) => {
        const v_path = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => {
          const _p$40 = "current.json";
          return _p$40;
        });
        const v_text = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => v_fixture);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_surface.val, "remove", []);
        const destructured_6866 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_open, [v_path, v_text]);
        v_surface.val = _M0FP36vectie14moondesk_2dweb6bridge3get(destructured_6866, "surface");
        v_surface.val;
        v_editor.val = _M0FP36vectie14moondesk_2dweb6bridge3get(destructured_6866, "editor");
        v_editor.val;
        v_language.val = _M0FP36vectie14moondesk_2dweb6bridge3get(destructured_6866, "language");
        v_language.val;
        const _tmp$34 = v_emit.val;
        const _p$40 = "scroll";
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$34, [_p$40, v_editor.val]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      const v_reopen = _p$39;
      const _p$40 = "sample comparison shows precise changes, navigates and downloads without a draft input";
      const _p$41 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$3, _err_cont$3) => {
        const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$35 = v_surface.val;
        const _p$42 = "[data-json-comparison]";
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$35, "querySelector", [_p$42]);
        let _tmp$36;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$36 = _ok._0;
        } else {
          return _bind$16;
        }
        const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$36, "tagName");
        const _p$43 = "details";
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$34, "equal", [_tmp$37, _p$43]);
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$38 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$44 = "download";
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control, [_p$44]);
        let _tmp$39;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$39 = _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$38, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$39, "disabled"), true]);
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_compare, []);
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _ok._0;
        } else {
          return _bind$20;
        }
        const _tmp$40 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_status, []);
        let _tmp$41;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$41 = _ok._0;
        } else {
          return _bind$21;
        }
        const _tmp$42 = _tmp$41;
        const _tmp$43 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$45 = "2 added, 1 removed, 3 changed";
        const _p$46 = "";
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$40, "match", [_tmp$42, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$43, [_p$45, _p$46])]);
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _ok._0;
        } else {
          return _bind$22;
        }
        const _tmp$44 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_rows, []);
        let _tmp$45;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$45 = _ok._0;
        } else {
          return _bind$23;
        }
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$44, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$45, "length"), 6]);
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _ok._0;
        } else {
          return _bind$24;
        }
        const _tmp$46 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_rows, []);
        let _tmp$47;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _tmp$47 = _ok._0;
        } else {
          return _bind$25;
        }
        const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$47, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "children"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "textContent");
        const _p$47 = "changed · \"/account/plan\"";
        const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$46, "equal", [_tmp$48, _p$47]);
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _ok._0;
        } else {
          return _bind$26;
        }
        const _tmp$49 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_rows, []);
        let _tmp$50;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _tmp$50 = _ok._0;
        } else {
          return _bind$27;
        }
        const _tmp$51 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$50, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "children"), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "textContent");
        const _p$48 = "Reference (string):\n\"trial\"";
        const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$49, "equal", [_tmp$51, _p$48]);
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _ok._0;
        } else {
          return _bind$28;
        }
        const _tmp$52 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_rows, []);
        let _tmp$53;
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _tmp$53 = _ok._0;
        } else {
          return _bind$29;
        }
        const _tmp$54 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$53, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "children"), _M0FP36vectie14moondesk_2dweb6bridge4text(2)), "textContent");
        const _p$49 = "Current draft (string):\n\"paid\"";
        const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$52, "equal", [_tmp$54, _p$49]);
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _ok._0;
        } else {
          return _bind$30;
        }
        const _tmp$55 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_selects, []);
        let _tmp$56;
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _tmp$56 = _ok._0;
        } else {
          return _bind$31;
        }
        const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$55, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$56, _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "disabled"), true]);
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _ok._0;
        } else {
          return _bind$32;
        }
        const v_old_selection = _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "selectionStart"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "selectionEnd"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "selectionDirection")]);
        const _bind$33 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_selects, []);
        let _tmp$57;
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          _tmp$57 = _ok._0;
        } else {
          return _bind$33;
        }
        const _bind$34 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$57, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "click", []);
        if (_bind$34.$tag === 1) {
          const _ok = _bind$34;
          _ok._0;
        } else {
          return _bind$34;
        }
        const _tmp$58 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _bind$35 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "value"), "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "selectionStart"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "selectionEnd")]);
        let _tmp$59;
        if (_bind$35.$tag === 1) {
          const _ok = _bind$35;
          _tmp$59 = _ok._0;
        } else {
          return _bind$35;
        }
        const _tmp$60 = _tmp$59;
        const _p$50 = "\"paid\"";
        const _bind$36 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$58, "equal", [_tmp$60, _p$50]);
        if (_bind$36.$tag === 1) {
          const _ok = _bind$36;
          _ok._0;
        } else {
          return _bind$36;
        }
        const _tmp$61 = v_surface.val;
        const _p$51 = "[data-action=\"source-navigation-back\"]";
        const _bind$37 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$61, "querySelector", [_p$51]);
        let _tmp$62;
        if (_bind$37.$tag === 1) {
          const _ok = _bind$37;
          _tmp$62 = _ok._0;
        } else {
          return _bind$37;
        }
        const _bind$38 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$62, "click", []);
        if (_bind$38.$tag === 1) {
          const _ok = _bind$38;
          _ok._0;
        } else {
          return _bind$38;
        }
        const _bind$39 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "selectionStart"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "selectionEnd"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "selectionDirection")]), v_old_selection]);
        if (_bind$39.$tag === 1) {
          const _ok = _bind$39;
          _ok._0;
        } else {
          return _bind$39;
        }
        const _p$52 = "download";
        const _bind$40 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control, [_p$52]);
        let _tmp$63;
        if (_bind$40.$tag === 1) {
          const _ok = _bind$40;
          _tmp$63 = _ok._0;
        } else {
          return _bind$40;
        }
        const _bind$41 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$63, "click", []);
        if (_bind$41.$tag === 1) {
          const _ok = _bind$41;
          _ok._0;
        } else {
          return _bind$41;
        }
        const _tmp$64 = v_downloads.val;
        const _p$53 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
        const _bind$42 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$64, "at", [_p$53]);
        let v_download;
        if (_bind$42.$tag === 1) {
          const _ok = _bind$42;
          v_download = _ok._0;
        } else {
          return _bind$42;
        }
        const _tmp$65 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$66 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_download, "name");
        const _p$54 = "json-differences.json";
        const _bind$43 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$65, "equal", [_tmp$66, _p$54]);
        if (_bind$43.$tag === 1) {
          const _ok = _bind$43;
          _ok._0;
        } else {
          return _bind$43;
        }
        const _tmp$67 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$68 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_download, "blob"), "type");
        const _p$55 = "application/json;charset=utf-8";
        const _bind$44 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$67, "equal", [_tmp$68, _p$55]);
        if (_bind$44.$tag === 1) {
          const _ok = _bind$44;
          _ok._0;
        } else {
          return _bind$44;
        }
        const _arg = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
        const _bind$45 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_download, "blob"), "text", []);
        let _tmp$69;
        if (_bind$45.$tag === 1) {
          const _ok = _bind$45;
          _tmp$69 = _ok._0;
        } else {
          return _bind$45;
        }
        const _bind$46 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$69, (_cont_param) => {
          let _err;
          _L: {
            const _bind$47 = _M0FP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs10initializeN16_2aasync__driverS901(new _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1718State__0(_cont_param, bindings, v_source_inputs, v_fixture, v_surface, v_editor, v_status, _arg));
            let _tmp$70;
            if (_bind$47.$tag === 1) {
              const _ok = _bind$47;
              _tmp$70 = _ok._0;
            } else {
              const _err$2 = _bind$47;
              _err = _err$2._0;
              break _L;
            }
            const _tmp$71 = _tmp$70;
            if (_tmp$71.$tag === 1) {
              const _Some = _tmp$71;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$70;
        if (_bind$46.$tag === 1) {
          const _ok = _bind$46;
          _tmp$70 = _ok._0;
        } else {
          return _bind$46;
        }
        const _tmp$71 = _tmp$70;
        if (_tmp$71.$tag === 1) {
          const _Some = _tmp$71;
          const _payload = _Some._0;
          return _M0FP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs10initializeN16_2aasync__driverS901(new _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1718State__0(_payload, bindings, v_source_inputs, v_fixture, v_surface, v_editor, v_status, _arg));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      });
      const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_t, "test", [_p$40, _p$41]);
      let _tmp$34;
      if (_bind$16.$tag === 1) {
        const _ok = _bind$16;
        _tmp$34 = _ok._0;
      } else {
        return _bind$16;
      }
      const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$34, (_cont_param) => {
        let _err;
        _L: {
          const _bind$18 = _M0FP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs10initializeN16_2aasync__driverS900(new _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__8(_cont_param, bindings, v_t, v_downloads, v_emit, v_timers, v_revoked, v_source_inputs, v_fixture, v_reference, v_surface, v_editor, v_language, v_control, v_field, v_status, v_input, v_compare, v_rows, v_selects, v_reopen, _cont$2, _err_cont$2));
          let _bind$19;
          if (_bind$18.$tag === 1) {
            const _ok = _bind$18;
            _bind$19 = _ok._0;
          } else {
            const _err$2 = _bind$18;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$19 === undefined) {
            return;
          } else {
            const _Some = _bind$19;
            const _payload = _Some;
            _cont$2(_payload);
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$35;
      if (_bind$17.$tag === 1) {
        const _ok = _bind$17;
        _tmp$35 = _ok._0;
      } else {
        return _bind$17;
      }
      const _tmp$36 = _tmp$35;
      if (_tmp$36.$tag === 1) {
        const _Some = _tmp$36;
        const _payload = _Some._0;
        return _M0FP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs10initializeN16_2aasync__driverS900(new _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1678State__8(_payload, bindings, v_t, v_downloads, v_emit, v_timers, v_revoked, v_source_inputs, v_fixture, v_reference, v_surface, v_editor, v_language, v_control, v_field, v_status, v_input, v_compare, v_rows, v_selects, v_reopen, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$14 = _M0FP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs10initializeN16_2aasync__driverS897(new _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1638State__0(_cont_param, v_original, v_original_create, v_original_revoke));
        let _tmp$34;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$34 = _ok._0;
        } else {
          const _err$2 = _bind$14;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$35 = _tmp$34;
        if (_tmp$35.$tag === 1) {
          const _Some = _tmp$35;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$14;
    if (_bind$13.$tag === 1) {
      const _ok = _bind$13;
      _bind$14 = _ok._0;
    } else {
      return _bind$13;
    }
    if (_bind$14 === undefined) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _Some = _bind$14;
      const _payload = _Some;
      return _M0FP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs10initializeN16_2aasync__driverS897(new _M0DTP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs82_24vectie_2fmoondesk_2dweb_2fsource__json__comparison__dom__test__mjs_2einitializeL5StateS1638State__0(_payload, v_original, v_original_create, v_original_revoke));
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$2, _p$3]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moondesk_2dweb40source__json__comparison__dom__test__mjs10initialize({meta: import.meta, "test": deskImport0["default"], "assert": deskImport1["default"], "readFileSync": deskImport2["readFileSync"], "installSourceEditorRuntime": deskImport3["installSourceEditorRuntime"]});
