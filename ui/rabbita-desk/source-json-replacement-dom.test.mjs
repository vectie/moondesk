// Generated from ui/desk-web/source_json_replacement_dom_test_mjs/module.mbt by scripts/build-web.mbtx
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
function _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
_M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
_M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
_M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__5.prototype.$tag = 5;
function _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__6(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
_M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__6.prototype.$tag = 6;
function _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__7(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
_M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__7.prototype.$tag = 7;
function _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__8(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
_M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__8.prototype.$tag = 8;
function _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__9(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
_M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__9.prototype.$tag = 9;
function _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__10(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
_M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__10.prototype.$tag = 10;
function _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__11(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
_M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__11.prototype.$tag = 11;
function _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__12(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
_M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__12.prototype.$tag = 12;
function _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__13(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
}
_M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__13.prototype.$tag = 13;
function _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__14(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
}
_M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__14.prototype.$tag = 14;
function _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__15(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
}
_M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__15.prototype.$tag = 15;
function _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__16(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
}
_M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__16.prototype.$tag = 16;
function _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__17(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
}
_M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__17.prototype.$tag = 17;
function _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__18(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
}
_M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__18.prototype.$tag = 18;
function _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__19(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
}
_M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__19.prototype.$tag = 19;
function _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__20(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
}
_M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__20.prototype.$tag = 20;
function _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__21(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
}
_M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__21.prototype.$tag = 21;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2608State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2608State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2438State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2438State__0.prototype.$tag = 0;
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
function _M0FP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs10initializeN16_2aasync__driverS897(_state) {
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
function _M0FP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs10initializeN16_2aasync__driverS898(_state) {
  const _State_0 = _state;
  const _arg = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = "true";
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_cont_param, _p$2]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs10initializeN16_2aasync__driverS899(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._12;
        const _cont = _State_1._11;
        const v_reopen = _State_1._10;
        const v_preview = _State_1._9;
        const v_inspect = _State_1._8;
        const v_field = _State_1._7;
        const v_control = _State_1._6;
        const v_editor = _State_1._5;
        const v_fixture = _State_1._4;
        const v_source_inputs = _State_1._3;
        const v_t = _State_1._2;
        const bindings = _State_1._1;
        const _p$2 = "failed editor insertion restores exact draft and selection without reporting success";
        const _p$3 = () => {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen, []);
          const _p$4 = "/orders/0/details/paid";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_inspect, [_p$4]);
          const _p$5 = "replace-open";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control, [_p$5]), "click", []);
          const _p$6 = "true";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_preview, [_p$6]);
          const v_selection = _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "selectionStart"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "selectionEnd"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "selectionDirection")]);
          const v_before = _M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs, "length");
          const _tmp$3 = v_editor.val;
          const _p$7 = () => {
            const _tmp$4 = v_editor.val;
            const _p$8 = "partial";
            _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$4, "value", _p$8);
            const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
            const _p$9 = "adapter insertion refused";
            return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$9]));
          };
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "setRangeText", _p$7);
          const _p$8 = "replace-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control, [_p$8]), "click", []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "value"), v_fixture]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs, "length"), v_before]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "selectionStart"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "selectionEnd"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "selectionDirection")]), v_selection]);
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
          const _p$9 = "replacement-status";
          const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field, [_p$9]), "textContent");
          const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$10 = "adapter insertion refused";
          const _p$11 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "match", [_tmp$5, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_p$10, _p$11])]);
          const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
          const _p$12 = "replacement-section";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field, [_p$12]), "hidden"), false]);
          const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
          const _p$13 = "replace-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control, [_p$13]), "disabled"), true]);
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
            const _bind$5 = _M0FP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__0(_cont_param));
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
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__0(_payload);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._14;
        const _cont$2 = _State_2._13;
        const v_reopen$2 = _State_2._12;
        const v_preview$2 = _State_2._11;
        const v_inspect$2 = _State_2._10;
        const v_field$2 = _State_2._9;
        const v_control$2 = _State_2._8;
        const v_editor$2 = _State_2._7;
        const v_fixture$2 = _State_2._6;
        const v_active_surface = _State_2._5;
        const v_source_inputs$2 = _State_2._4;
        const v_emit = _State_2._3;
        const v_t$2 = _State_2._2;
        const bindings$2 = _State_2._1;
        const _p$4 = "derived column editor failure rolls back bytes and selection without input event";
        const _p$5 = () => {
          const _p$6 = "value\na:b\n";
          const v_original = _p$6;
          const _p$7 = "fail.csv";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen$2, [_p$7, v_original]);
          const _tmp$6 = v_emit.val;
          const _p$8 = "scroll";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$8, v_editor$2.val]);
          const _p$9 = (v_name) => {
            const _tmp$7 = v_active_surface.val;
            const _p$10 = `[data-table-derive-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_name)}]`;
            return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "querySelector", [_p$10]);
          };
          const v_f = _p$9;
          const _p$10 = (v_name) => {
            const _tmp$7 = v_active_surface.val;
            const _p$11 = `[data-action=\"source-table-derive-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_name)}\"]`;
            return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "querySelector", [_p$11]);
          };
          const v_b = _p$10;
          const _p$11 = "column";
          const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_f, [_p$11]);
          const _p$12 = "value";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$7, "value", _p$12);
          const _p$13 = "delimiter";
          const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_f, [_p$13]);
          const _p$14 = ":";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$8, "value", _p$14);
          const _p$15 = "part";
          const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_f, [_p$15]);
          const _p$16 = "2";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$9, "value", _p$16);
          const _p$17 = "name";
          const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_f, [_p$17]);
          const _p$18 = "key";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$10, "value", _p$18);
          const _p$19 = "review";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_b, [_p$19]), "click", []);
          const v_count = _M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$2, "length");
          const v_selection = _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$2.val, "selectionStart"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$2.val, "selectionEnd"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$2.val, "selectionDirection")]);
          const _tmp$11 = v_editor$2.val;
          const _p$20 = () => {
            const _tmp$12 = v_editor$2.val;
            const _p$21 = "partial";
            _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$12, "value", _p$21);
            const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
            const _p$22 = "table adapter failed";
            return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [_p$22]));
          };
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$11, "setRangeText", _p$20);
          const _p$21 = "apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_b, [_p$21]), "click", []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$2.val, "value"), v_original]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$2, "length"), v_count]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$2.val, "selectionStart"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$2.val, "selectionEnd"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$2.val, "selectionDirection")]), v_selection]);
          const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
          const _p$22 = "status";
          const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_f, [_p$22]), "textContent");
          const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$23 = "table adapter failed";
          const _p$24 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "match", [_tmp$13, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$14, [_p$23, _p$24])]);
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
            const _bind$7 = _M0FP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__1(_cont_param, bindings$2, v_t$2, v_source_inputs$2, v_fixture$2, v_editor$2, v_control$2, v_field$2, v_inspect$2, v_preview$2, v_reopen$2, _cont$2, _err_cont$2));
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
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__1(_payload, bindings$2, v_t$2, v_source_inputs$2, v_fixture$2, v_editor$2, v_control$2, v_field$2, v_inspect$2, v_preview$2, v_reopen$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._16;
        const _cont$3 = _State_3._15;
        const v_reopen$3 = _State_3._14;
        const v_preview$3 = _State_3._13;
        const v_inspect$3 = _State_3._12;
        const v_field$3 = _State_3._11;
        const v_control$3 = _State_3._10;
        const v_language = _State_3._9;
        const v_editor$3 = _State_3._8;
        const v_surface = _State_3._7;
        const v_fixture$3 = _State_3._6;
        const v_active_surface$2 = _State_3._5;
        const v_source_inputs$3 = _State_3._4;
        const v_emit$2 = _State_3._3;
        const v_t$3 = _State_3._2;
        const bindings$3 = _State_3._1;
        const _p$6 = "derived column rejects stale settings, draft, file identity and unavailable editors";
        const _p$7 = () => {
          const _p$8 = "sample.tsv";
          const _p$9 = "id\tvalue\n001\t A|B \n";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen$3, [_p$8, _p$9]);
          const _tmp$9 = v_language.val;
          const _p$10 = "Plain text";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$9, "textContent", _p$10);
          const _tmp$10 = v_emit$2.val;
          const _p$11 = "scroll";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_p$11, v_editor$3.val]);
          const _p$12 = (v_name) => {
            const _tmp$11 = v_active_surface$2.val;
            const _p$13 = `[data-table-derive-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_name)}]`;
            return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "querySelector", [_p$13]);
          };
          const v_f = _p$12;
          const _p$13 = (v_name) => {
            const _tmp$11 = v_active_surface$2.val;
            const _p$14 = `[data-action=\"source-table-derive-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_name)}\"]`;
            return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "querySelector", [_p$14]);
          };
          const v_b = _p$13;
          const _p$14 = () => {
            const _p$15 = "column";
            const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_f, [_p$15]);
            const _p$16 = "value";
            _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$11, "value", _p$16);
            const _p$17 = "delimiter";
            const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_f, [_p$17]);
            const _p$18 = "|";
            _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$12, "value", _p$18);
            const _p$19 = "name";
            const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_f, [_p$19]);
            const _p$20 = "key";
            _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$13, "value", _p$20);
            const _p$21 = "part";
            const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_f, [_p$21]);
            const _p$22 = "2";
            _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$14, "value", _p$22);
            return _M0FP36vectie14moondesk_2dweb6bridge7missing;
          };
          const v_configure = _p$14;
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_configure, []);
          const _p$15 = "review";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_b, [_p$15]), "click", []);
          const _p$16 = "part";
          const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_f, [_p$16]);
          const _p$17 = "1";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$11, "value", _p$17);
          const _p$18 = "apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_b, [_p$18]), "click", []);
          const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
          const _p$19 = "status";
          const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_f, [_p$19]), "textContent");
          const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$20 = "changed";
          const _p$21 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "match", [_tmp$13, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$14, [_p$20, _p$21])]);
          const _p$22 = "review";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_b, [_p$22]), "click", []);
          const _p$23 = "name";
          const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_f, [_p$23]);
          const _p$24 = "other";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$15, "value", _p$24);
          const _tmp$16 = v_emit$2.val;
          const _p$25 = "input";
          const _p$26 = "name";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$16, [_p$25, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_f, [_p$26])]);
          const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
          const _p$27 = "apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_b, [_p$27]), "disabled"), true]);
          const _p$28 = "review";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_b, [_p$28]), "click", []);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_editor$3.val, "disabled", true);
          const _tmp$18 = v_emit$2.val;
          const _p$29 = "scroll";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$18, [_p$29, v_editor$3.val]);
          const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
          const _p$30 = "apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$19, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_b, [_p$30]), "disabled"), true]);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_editor$3.val, "disabled", false);
          const _tmp$20 = v_emit$2.val;
          const _p$31 = "scroll";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$20, [_p$31, v_editor$3.val]);
          const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
          const _p$32 = "apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$21, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_b, [_p$32]), "disabled"), true]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_configure, []);
          const _p$33 = "review";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_b, [_p$33]), "click", []);
          const _p$34 = "apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_b, [_p$34]), "click", []);
          const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
          const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$3.val, "value");
          const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$35 = "\"001\"\\t\" A\\|B \"\\t\"B \"";
          const _p$36 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$22, "match", [_tmp$23, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$24, [_p$35, _p$36])]);
          const _tmp$25 = v_editor$3.val;
          const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$3.val, "value");
          const _p$37 = "\n";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$25, "value", _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$26, _p$37));
          const _tmp$27 = v_emit$2.val;
          const _p$38 = "input";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$27, [_p$38, v_editor$3.val]);
          const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
          const _p$39 = "undo";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$28, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_b, [_p$39]), "disabled"), true]);
          const _p$40 = "review";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_b, [_p$40]), "click", []);
          const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_surface.val, "dataset");
          const _p$41 = "other.tsv";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$29, "sourcePath", _p$41);
          const _tmp$30 = v_emit$2.val;
          const _p$42 = "scroll";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$30, [_p$42, v_editor$3.val]);
          const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
          const _p$43 = "apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$31, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_b, [_p$43]), "disabled"), true]);
          const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
          const _p$44 = "column";
          const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_f, [_p$44]), "value");
          const _p$45 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$32, "equal", [_tmp$33, _p$45]);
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
            const _bind$9 = _M0FP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__2(_cont_param, bindings$3, v_t$3, v_emit$2, v_source_inputs$3, v_active_surface$2, v_fixture$3, v_editor$3, v_control$3, v_field$3, v_inspect$3, v_preview$3, v_reopen$3, _cont$3, _err_cont$3));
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
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__2(_payload, bindings$3, v_t$3, v_emit$2, v_source_inputs$3, v_active_surface$2, v_fixture$3, v_editor$3, v_control$3, v_field$3, v_inspect$3, v_preview$3, v_reopen$3, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._16;
        const _cont$4 = _State_4._15;
        const v_reopen$4 = _State_4._14;
        const v_preview$4 = _State_4._13;
        const v_inspect$4 = _State_4._12;
        const v_field$4 = _State_4._11;
        const v_control$4 = _State_4._10;
        const v_language$2 = _State_4._9;
        const v_editor$4 = _State_4._8;
        const v_surface$2 = _State_4._7;
        const v_fixture$4 = _State_4._6;
        const v_active_surface$3 = _State_4._5;
        const v_source_inputs$4 = _State_4._4;
        const v_emit$3 = _State_4._3;
        const v_t$4 = _State_4._2;
        const bindings$4 = _State_4._1;
        const _p$8 = "derived Apply and Undo work through real-textarea newline normalization";
        const _p$9 = () => {
          const _p$10 = "normalized.csv";
          const _p$11 = "";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen$4, [_p$10, _p$11]);
          const _tmp$12 = v_language$2.val;
          const _p$12 = "Plain text";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$12, "textContent", _p$12);
          const _p$13 = "";
          const v_normalized = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$13);
          const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
          const _tmp$14 = v_editor$4.val;
          const _p$14 = "value";
          const _p$15 = () => v_normalized.val;
          const _tmp$15 = { _0: "get", _1: _p$15 };
          const _p$16 = (v_value) => {
            const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [v_value]);
            const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
            const _p$17 = "\\r\\n?";
            const _p$18 = "g";
            const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$17, [_p$17, _p$18]);
            const _p$19 = "\n";
            v_normalized.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "replace", [_tmp$18, _p$19]);
            v_normalized.val;
            return _M0FP36vectie14moondesk_2dweb6bridge7missing;
          };
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "defineProperty", [_tmp$14, _p$14, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$15, { _0: "set", _1: _p$16 }, { _0: "configurable", _1: true }], 3))]);
          const _tmp$16 = v_editor$4.val;
          const _p$17 = "id,value\r\n001,\"A|B\r\nC\"\r\n";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$16, "value", _p$17);
          const _tmp$17 = v_emit$3.val;
          const _p$18 = "input";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$17, [_p$18, v_editor$4.val]);
          const v_original = _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$4.val, "value");
          const v_count = _M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$4, "length");
          const _p$19 = (v_name) => {
            const _tmp$18 = v_active_surface$3.val;
            const _p$20 = `[data-table-derive-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_name)}]`;
            return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$18, "querySelector", [_p$20]);
          };
          const v_f = _p$19;
          const _p$20 = (v_name) => {
            const _tmp$18 = v_active_surface$3.val;
            const _p$21 = `[data-action=\"source-table-derive-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_name)}\"]`;
            return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$18, "querySelector", [_p$21]);
          };
          const v_b = _p$20;
          const _p$21 = "column";
          const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_f, [_p$21]);
          const _p$22 = "value";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$18, "value", _p$22);
          const _p$23 = "delimiter";
          const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_f, [_p$23]);
          const _p$24 = "|";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$19, "value", _p$24);
          const _p$25 = "part";
          const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_f, [_p$25]);
          const _p$26 = "2";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$20, "value", _p$26);
          const _p$27 = "name";
          const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_f, [_p$27]);
          const _p$28 = "key";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$21, "value", _p$28);
          const _p$29 = "review";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_b, [_p$29]), "click", []);
          const _p$30 = "apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_b, [_p$30]), "click", []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$4, "length"), _M0FP36vectie14moondesk_2dweb6bridge3add(v_count, 1)]);
          const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
          const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$4.val, "value");
          const _p$31 = "\"id\",\"value\",\"key\"\n\"001\",\"A|B\nC\",\"B\nC\"\n";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$22, "equal", [_tmp$23, _p$31]);
          const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
          const _p$32 = "status";
          const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_f, [_p$32]), "textContent");
          const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$33 = "applied";
          const _p$34 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$24, "match", [_tmp$25, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$26, [_p$33, _p$34])]);
          const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
          const _p$35 = "undo";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$27, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_b, [_p$35]), "disabled"), false]);
          const _p$36 = "undo";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_b, [_p$36]), "click", []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$4.val, "value"), v_original]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$4, "length"), _M0FP36vectie14moondesk_2dweb6bridge3add(v_count, 2)]);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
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
            const _bind$11 = _M0FP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__3(_cont_param, bindings$4, v_t$4, v_emit$3, v_source_inputs$4, v_active_surface$3, v_fixture$4, v_surface$2, v_editor$4, v_language$2, v_control$4, v_field$4, v_inspect$4, v_preview$4, v_reopen$4, _cont$4, _err_cont$4));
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
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__3(_payload, bindings$4, v_t$4, v_emit$3, v_source_inputs$4, v_active_surface$3, v_fixture$4, v_surface$2, v_editor$4, v_language$2, v_control$4, v_field$4, v_inspect$4, v_preview$4, v_reopen$4, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._16;
        const _cont$5 = _State_5._15;
        const v_reopen$5 = _State_5._14;
        const v_preview$5 = _State_5._13;
        const v_inspect$5 = _State_5._12;
        const v_field$5 = _State_5._11;
        const v_control$5 = _State_5._10;
        const v_language$3 = _State_5._9;
        const v_editor$5 = _State_5._8;
        const v_surface$3 = _State_5._7;
        const v_fixture$5 = _State_5._6;
        const v_active_surface$4 = _State_5._5;
        const v_source_inputs$5 = _State_5._4;
        const v_emit$4 = _State_5._3;
        const v_t$5 = _State_5._2;
        const bindings$5 = _State_5._1;
        const _p$10 = "CSV derived column production preview Apply Undo and cancellation preserve ordinary draft semantics";
        const _p$11 = () => {
          const _p$12 = "id,value\n001, A:: B \n002,C\n";
          const v_original = _p$12;
          const _p$13 = "orders.csv";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen$5, [_p$13, v_original]);
          const _tmp$15 = v_language$3.val;
          const _p$14 = "Plain text";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$15, "textContent", _p$14);
          const _tmp$16 = v_emit$4.val;
          const _p$15 = "scroll";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$16, [_p$15, v_editor$5.val]);
          const _p$16 = (v_name) => {
            const _tmp$17 = v_active_surface$4.val;
            const _p$17 = `[data-table-derive-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_name)}]`;
            return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "querySelector", [_p$17]);
          };
          const v_f = _p$16;
          const _p$17 = (v_name) => {
            const _tmp$17 = v_active_surface$4.val;
            const _p$18 = `[data-action=\"source-table-derive-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_name)}\"]`;
            return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "querySelector", [_p$18]);
          };
          const v_b = _p$17;
          const _p$18 = "column";
          const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_f, [_p$18]);
          const _p$19 = "value";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$17, "value", _p$19);
          const _p$20 = "delimiter";
          const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_f, [_p$20]);
          const _p$21 = "::";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$18, "value", _p$21);
          const _p$22 = "part";
          const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_f, [_p$22]);
          const _p$23 = "2";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$19, "value", _p$23);
          const _p$24 = "name";
          const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_f, [_p$24]);
          const _p$25 = "key";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$20, "value", _p$25);
          const _p$26 = "trim";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_f, [_p$26]), "checked", true);
          const _p$27 = "review";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_b, [_p$27]), "click", []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$5.val, "value"), v_original]);
          const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
          const _p$28 = "preview";
          const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_f, [_p$28]), "textContent");
          const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$29 = "\"derived\": \"B\"";
          const _p$30 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$21, "match", [_tmp$22, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$23, [_p$29, _p$30])]);
          const v_count = _M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$5, "length");
          const _p$31 = "apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_b, [_p$31]), "click", []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$5, "length"), _M0FP36vectie14moondesk_2dweb6bridge3add(v_count, 1)]);
          const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
          const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$5.val, "value");
          const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$32 = "\"001\",\" A:: B \",\"B\"";
          const _p$33 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$24, "match", [_tmp$25, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$26, [_p$32, _p$33])]);
          const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
          const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_surface$3.val, "dataset"), "sourceRuntimeDirty");
          const _p$34 = "true";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$27, "equal", [_tmp$28, _p$34]);
          const _p$35 = "undo";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_b, [_p$35]), "click", []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$5.val, "value"), v_original]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$5, "length"), _M0FP36vectie14moondesk_2dweb6bridge3add(v_count, 2)]);
          const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
          const _p$36 = "undo";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$29, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_b, [_p$36]), "disabled"), true]);
          const _p$37 = "review";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_b, [_p$37]), "click", []);
          const _p$38 = "cancel";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_b, [_p$38]), "click", []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$5.val, "value"), v_original]);
          const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
          const _p$39 = "apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$30, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_b, [_p$39]), "disabled"), true]);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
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
            const _bind$13 = _M0FP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__4(_cont_param, bindings$5, v_t$5, v_emit$4, v_source_inputs$5, v_active_surface$4, v_fixture$5, v_surface$3, v_editor$5, v_language$3, v_control$5, v_field$5, v_inspect$5, v_preview$5, v_reopen$5, _cont$5, _err_cont$5));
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
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__4(_payload, bindings$5, v_t$5, v_emit$4, v_source_inputs$5, v_active_surface$4, v_fixture$5, v_surface$3, v_editor$5, v_language$3, v_control$5, v_field$5, v_inspect$5, v_preview$5, v_reopen$5, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._16;
        const _cont$6 = _State_6._15;
        const v_reopen$6 = _State_6._14;
        const v_preview$6 = _State_6._13;
        const v_inspect$6 = _State_6._12;
        const v_field$6 = _State_6._11;
        const v_control$6 = _State_6._10;
        const v_language$4 = _State_6._9;
        const v_editor$6 = _State_6._8;
        const v_surface$4 = _State_6._7;
        const v_fixture$6 = _State_6._6;
        const v_active_surface$5 = _State_6._5;
        const v_source_inputs$6 = _State_6._4;
        const v_emit$5 = _State_6._3;
        const v_t$6 = _State_6._2;
        const bindings$6 = _State_6._1;
        const _p$12 = "mounted insertion failed adapter restores exact source without a draft event";
        const _p$13 = () => {
          const _p$14 = "insert.json";
          const _p$15 = "[1]";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen$6, [_p$14, _p$15]);
          const _p$16 = "insert-open";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$6, [_p$16]), "click", []);
          const _p$17 = "insert-value";
          const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$6, [_p$17]);
          const _p$18 = "true";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$18, "value", _p$18);
          const _p$19 = "insert-review";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$6, [_p$19]), "click", []);
          const v_count = _M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$6, "length");
          const v_selection = _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$6.val, "selectionStart"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$6.val, "selectionEnd"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$6.val, "selectionDirection")]);
          const _tmp$19 = v_editor$6.val;
          const _p$20 = () => {
            const _tmp$20 = v_editor$6.val;
            const _p$21 = "partial";
            _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$20, "value", _p$21);
            const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
            const _p$22 = "insertion refused";
            return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$21, [_p$22]));
          };
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$19, "setRangeText", _p$20);
          const _p$21 = "insert-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$6, [_p$21]), "click", []);
          const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert");
          const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$6.val, "value");
          const _p$22 = "[1]";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$20, "equal", [_tmp$21, _p$22]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$6, "length"), v_count]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$6.val, "selectionStart"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$6.val, "selectionEnd"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$6.val, "selectionDirection")]), v_selection]);
          const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert");
          const _p$23 = "insert-status";
          const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$6, [_p$23]), "textContent");
          const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$24 = "insertion refused";
          const _p$25 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$22, "match", [_tmp$23, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$24, [_p$24, _p$25])]);
          const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert");
          const _p$26 = "insert-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$25, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$6, [_p$26]), "disabled"), true]);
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
            const _bind$15 = _M0FP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__5(_cont_param, bindings$6, v_t$6, v_emit$5, v_source_inputs$6, v_active_surface$5, v_fixture$6, v_surface$4, v_editor$6, v_language$4, v_control$6, v_field$6, v_inspect$6, v_preview$6, v_reopen$6, _cont$6, _err_cont$6));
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
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__5(_payload, bindings$6, v_t$6, v_emit$5, v_source_inputs$6, v_active_surface$5, v_fixture$6, v_surface$4, v_editor$6, v_language$4, v_control$6, v_field$6, v_inspect$6, v_preview$6, v_reopen$6, _cont$6, _err_cont$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 7: {
        const _State_7 = _state$2;
        const _err_cont$7 = _State_7._16;
        const _cont$7 = _State_7._15;
        const v_reopen$7 = _State_7._14;
        const v_preview$7 = _State_7._13;
        const v_inspect$7 = _State_7._12;
        const v_field$7 = _State_7._11;
        const v_control$7 = _State_7._10;
        const v_language$5 = _State_7._9;
        const v_editor$7 = _State_7._8;
        const v_surface$5 = _State_7._7;
        const v_fixture$7 = _State_7._6;
        const v_active_surface$6 = _State_7._5;
        const v_source_inputs$7 = _State_7._4;
        const v_emit$6 = _State_7._3;
        const v_t$7 = _State_7._2;
        const bindings$7 = _State_7._1;
        const _p$14 = "mounted insertion invalidates previews on edits, target and file changes; rejects duplicate keys";
        const _p$15 = () => {
          const _p$16 = "insert.json";
          const _p$17 = "{\"a\":[],\"b\":0}";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen$7, [_p$16, _p$17]);
          const _p$18 = "insert-open";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$7, [_p$18]), "click", []);
          const _p$19 = "insert-key";
          const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$7, [_p$19]);
          const _p$20 = "a";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$21, "value", _p$20);
          const _p$21 = "insert-value";
          const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$7, [_p$21]);
          const _p$22 = "1";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$22, "value", _p$22);
          const _p$23 = "insert-review";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$7, [_p$23]), "click", []);
          const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$7, "assert");
          const _p$24 = "insert-status";
          const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$7, [_p$24]), "textContent");
          const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$25 = "decoded key";
          const _p$26 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$23, "match", [_tmp$24, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$25, [_p$25, _p$26])]);
          const _p$27 = "insert-key";
          const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$7, [_p$27]);
          const _p$28 = "c";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$26, "value", _p$28);
          const _tmp$27 = v_emit$6.val;
          const _p$29 = "input";
          const _p$30 = "insert-key";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$27, [_p$29, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$7, [_p$30])]);
          const _p$31 = "insert-review";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$7, [_p$31]), "click", []);
          const _p$32 = "insert-position";
          const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$7, [_p$32]);
          const _p$33 = "0";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$28, "value", _p$33);
          const _tmp$29 = v_emit$6.val;
          const _p$34 = "input";
          const _p$35 = "insert-position";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$29, [_p$34, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$7, [_p$35])]);
          const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$7, "assert");
          const _p$36 = "insert-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$30, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$7, [_p$36]), "disabled"), true]);
          const _p$37 = "insert-review";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$7, [_p$37]), "click", []);
          const _p$38 = "insert-value";
          const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$7, [_p$38]);
          const _p$39 = "2";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$31, "value", _p$39);
          const _p$40 = "insert-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$7, [_p$40]), "click", []);
          const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$7, "assert");
          const _p$41 = "insert-status";
          const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$7, [_p$41]), "textContent");
          const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$42 = "changed";
          const _p$43 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$32, "match", [_tmp$33, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$34, [_p$42, _p$43])]);
          const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$7, "assert");
          const _tmp$36 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$7.val, "value");
          const _p$44 = "{\"a\":[],\"b\":0}";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$35, "equal", [_tmp$36, _p$44]);
          const _p$45 = "insert-review";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$7, [_p$45]), "click", []);
          const _tmp$37 = v_editor$7.val;
          const _p$46 = "{\"a\":[],\"b\":1}";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$37, "value", _p$46);
          const _tmp$38 = v_emit$6.val;
          const _p$47 = "input";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$38, [_p$47, v_editor$7.val]);
          const _tmp$39 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$7, "assert");
          const _p$48 = "insert-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$39, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$7, [_p$48]), "disabled"), true]);
          const _p$49 = "insert-review";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$7, [_p$49]), "click", []);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_editor$7.val, "disabled", true);
          const _tmp$40 = v_emit$6.val;
          const _p$50 = "scroll";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$40, [_p$50, v_editor$7.val]);
          const _tmp$41 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$7, "assert");
          const _p$51 = "insert-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$41, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$7, [_p$51]), "disabled"), true]);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_editor$7.val, "disabled", false);
          const _tmp$42 = v_emit$6.val;
          const _p$52 = "scroll";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$42, [_p$52, v_editor$7.val]);
          const _tmp$43 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$7, "assert");
          const _p$53 = "insert-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$43, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$7, [_p$53]), "disabled"), true]);
          const _p$54 = "/a";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_inspect$7, [_p$54]);
          const _tmp$44 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$7, "assert");
          const _p$55 = "insert-section";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$44, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$7, [_p$55]), "hidden"), true]);
          const _p$56 = "insert-open";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$7, [_p$56]), "click", []);
          const _p$57 = "insert-value";
          const _tmp$45 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$7, [_p$57]);
          const _p$58 = "true";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$45, "value", _p$58);
          const _p$59 = "insert-review";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$7, [_p$59]), "click", []);
          const _p$60 = "insert-cancel";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$7, [_p$60]), "click", []);
          const _tmp$46 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$7, "assert");
          const _p$61 = "insert-section";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$46, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$7, [_p$61]), "hidden"), true]);
          const _p$62 = "insert-open";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$7, [_p$62]), "click", []);
          const _p$63 = "insert-value";
          const _tmp$47 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$7, [_p$63]);
          const _p$64 = "true";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$47, "value", _p$64);
          const _p$65 = "insert-review";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$7, [_p$65]), "click", []);
          const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_surface$5.val, "dataset");
          const _p$66 = "another.json";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$48, "sourcePath", _p$66);
          const _tmp$49 = v_emit$6.val;
          const _p$67 = "scroll";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$49, [_p$67, v_editor$7.val]);
          const _tmp$50 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$7, "assert");
          const _p$68 = "insert-section";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$50, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$7, [_p$68]), "hidden"), true]);
          const _p$69 = "/b";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_inspect$7, [_p$69]);
          const _tmp$51 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$7, "assert");
          const _p$70 = "insert-open";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$51, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$7, [_p$70]), "disabled"), true]);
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
            const _bind$17 = _M0FP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__6(_cont_param, bindings$7, v_t$7, v_emit$6, v_source_inputs$7, v_active_surface$6, v_fixture$7, v_surface$5, v_editor$7, v_language$5, v_control$7, v_field$7, v_inspect$7, v_preview$7, v_reopen$7, _cont$7, _err_cont$7));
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
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__6(_payload, bindings$7, v_t$7, v_emit$6, v_source_inputs$7, v_active_surface$6, v_fixture$7, v_surface$5, v_editor$7, v_language$5, v_control$7, v_field$7, v_inspect$7, v_preview$7, v_reopen$7, _cont$7, _err_cont$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 8: {
        const _State_8 = _state$2;
        const _err_cont$8 = _State_8._16;
        const _cont$8 = _State_8._15;
        const v_reopen$8 = _State_8._14;
        const v_preview$8 = _State_8._13;
        const v_inspect$8 = _State_8._12;
        const v_field$8 = _State_8._11;
        const v_control$8 = _State_8._10;
        const v_language$6 = _State_8._9;
        const v_editor$8 = _State_8._8;
        const v_surface$6 = _State_8._7;
        const v_fixture$8 = _State_8._6;
        const v_active_surface$7 = _State_8._5;
        const v_source_inputs$8 = _State_8._4;
        const v_emit$7 = _State_8._3;
        const v_t$8 = _State_8._2;
        const bindings$8 = _State_8._1;
        const _p$16 = "mounted insertion previews then emits one ordinary draft event at first, middle and last positions";
        const _p$17 = () => {
          const _p$18 = "[1e+02, 3]";
          const _p$19 = "";
          const _p$20 = "[2.00,1e+02, 3]";
          const _p$21 = "[1e+02, 2.00,3]";
          const _p$22 = "[1e+02, 3,2.00]";
          const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$18, _p$19, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$20, _p$21, _p$22])]);
          const _p$23 = "{\"a\":1e+02, \"b\":3}";
          const _p$24 = "c";
          const _p$25 = "{\"c\": 2.00,\"a\":1e+02, \"b\":3}";
          const _p$26 = "{\"a\":1e+02, \"c\": 2.00,\"b\":3}";
          const _p$27 = "{\"a\":1e+02, \"b\":3,\"c\": 2.00}";
          const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$24, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$23, _p$24, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$25, _p$26, _p$27])])]));
          const _bind$18 = _bind$17.len;
          const _bind$19 = _bind$17.buf;
          let _tmp$25 = 0;
          while (true) {
            const _ = _tmp$25;
            if (_ < _bind$18) {
              const item_25022 = _bind$19[_];
              const v_text = _M0FP36vectie14moondesk_2dweb6bridge3get(item_25022, "0");
              const v_key = _M0FP36vectie14moondesk_2dweb6bridge3get(item_25022, "1");
              const v_expected = _M0FP36vectie14moondesk_2dweb6bridge3get(item_25022, "2");
              let v_position = 0;
              while (true) {
                const _p$28 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_position, 3, "<");
                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$28)) {
                  const _p$29 = "insert.json";
                  _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen$8, [_p$29, v_text]);
                  const _p$30 = "insert-open";
                  _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$8, [_p$30]), "click", []);
                  const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "assert");
                  const _p$31 = "insert-section";
                  _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$26, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$8, [_p$31]), "hidden"), false]);
                  const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "assert");
                  const _p$32 = "insert-position";
                  const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$8, [_p$32]), "value");
                  const _p$33 = "2";
                  _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$27, "equal", [_tmp$28, _p$33]);
                  const _p$34 = "insert-key";
                  _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$8, [_p$34]), "value", v_key);
                  const _p$35 = "insert-position";
                  _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$8, [_p$35]), "value", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [v_position]));
                  const _p$36 = "insert-value";
                  const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$8, [_p$36]);
                  const _p$37 = "2.00";
                  _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$29, "value", _p$37);
                  const _tmp$30 = v_emit$7.val;
                  const _p$38 = "input";
                  const _p$39 = "insert-value";
                  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$30, [_p$38, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$8, [_p$39])]);
                  const _p$40 = "insert-review";
                  _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$8, [_p$40]), "click", []);
                  const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "assert");
                  const _p$41 = "insert-before";
                  const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$8, [_p$41]), "textContent");
                  const _p$42 = `Before:\n${_M0FP36vectie14moondesk_2dweb6bridge4text(v_text)}`;
                  _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$31, "equal", [_tmp$32, _p$42]);
                  const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "assert");
                  const _p$43 = "insert-after";
                  const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$8, [_p$43]), "textContent");
                  const _p$44 = `After:\n${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_expected, _M0FP36vectie14moondesk_2dweb6bridge4text(v_position)))}`;
                  _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$33, "equal", [_tmp$34, _p$44]);
                  const v_count = _M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$8, "length");
                  _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$8.val, "value"), v_text]);
                  _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_surface$6.val, "dataset"), "sourceRuntimeDirty"), _M0FP36vectie14moondesk_2dweb6bridge7missing]);
                  const _p$45 = "insert-apply";
                  _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$8, [_p$45]), "click", []);
                  _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$8.val, "value"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_expected, _M0FP36vectie14moondesk_2dweb6bridge4text(v_position))]);
                  _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$8, "length"), _M0FP36vectie14moondesk_2dweb6bridge3add(v_count, 1)]);
                  const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "assert");
                  const _tmp$36 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_surface$6.val, "dataset"), "sourceRuntimeDirty");
                  const _p$46 = "true";
                  _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$35, "equal", [_tmp$36, _p$46]);
                  const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "assert");
                  const _p$47 = "insert-section";
                  _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$37, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$8, [_p$47]), "hidden"), true]);
                  const _p$48 = "insert-apply";
                  _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$8, [_p$48]), "click", []);
                  _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$8, "length"), _M0FP36vectie14moondesk_2dweb6bridge3add(v_count, 1)]);
                  let _tmp$38;
                  const _p$49 = "[";
                  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "startsWith", [_p$49]))) {
                    const _p$50 = `/${_M0FP36vectie14moondesk_2dweb6bridge4text(v_position)}`;
                    _tmp$38 = _p$50;
                  } else {
                    const _p$50 = "/c";
                    _tmp$38 = _p$50;
                  }
                  _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_inspect$8, [_tmp$38]);
                  const _p$50 = "replace-open";
                  _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$8, [_p$50]), "click", []);
                  const _tmp$39 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "assert");
                  const _p$51 = "replacement";
                  const _tmp$40 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$8, [_p$51]), "value");
                  const _p$52 = "2.00";
                  _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$39, "equal", [_tmp$40, _p$52]);
                  v_position = _M0FP36vectie14moondesk_2dweb6bridge3add(v_position, 1);
                  v_position;
                  continue;
                } else {
                  break;
                }
              }
              _tmp$25 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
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
            const _bind$19 = _M0FP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__7(_cont_param, bindings$8, v_t$8, v_emit$7, v_source_inputs$8, v_active_surface$7, v_fixture$8, v_surface$6, v_editor$8, v_language$6, v_control$8, v_field$8, v_inspect$8, v_preview$8, v_reopen$8, _cont$8, _err_cont$8));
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
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__7(_payload, bindings$8, v_t$8, v_emit$7, v_source_inputs$8, v_active_surface$7, v_fixture$8, v_surface$6, v_editor$8, v_language$6, v_control$8, v_field$8, v_inspect$8, v_preview$8, v_reopen$8, _cont$8, _err_cont$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 9: {
        const _State_9 = _state$2;
        const _err_cont$9 = _State_9._16;
        const _cont$9 = _State_9._15;
        const v_reopen$9 = _State_9._14;
        const v_preview$9 = _State_9._13;
        const v_inspect$9 = _State_9._12;
        const v_field$9 = _State_9._11;
        const v_control$9 = _State_9._10;
        const v_language$7 = _State_9._9;
        const v_editor$9 = _State_9._8;
        const v_surface$7 = _State_9._7;
        const v_fixture$9 = _State_9._6;
        const v_active_surface$8 = _State_9._5;
        const v_source_inputs$9 = _State_9._4;
        const v_emit$8 = _State_9._3;
        const v_t$9 = _State_9._2;
        const bindings$9 = _State_9._1;
        const _p$18 = "large root replacement reports shortened previews but applies full exact value";
        const _p$19 = () => {
          const _p$20 = "array.json";
          const _p$21 = " [0, 1] \n";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen$9, [_p$20, _p$21]);
          const _p$22 = "replace-open";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$9, [_p$22]), "click", []);
          const _p$23 = "{\"label\":\"";
          const _p$24 = "x";
          const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$23, _M0FP36vectie14moondesk_2dweb6bridge4call(_p$24, "repeat", [4500]));
          const _p$25 = "\",\"id\":900719925474099312345}";
          const v_replacement = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$27, _p$25);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_preview$9, [v_replacement]);
          const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$9, "assert");
          const _p$26 = "replacement-status";
          const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$9, [_p$26]), "textContent");
          const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$27 = "Preview shortened";
          const _p$28 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$28, "match", [_tmp$29, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$30, [_p$27, _p$28])]);
          const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$9, "assert");
          const _p$29 = "replacement-status";
          const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$9, [_p$29]), "textContent");
          const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$30 = "\\(root\\)";
          const _p$31 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$31, "match", [_tmp$32, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$33, [_p$30, _p$31])]);
          const v_before = _M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$9, "length");
          const _p$32 = "replace-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$9, [_p$32]), "click", []);
          const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$9, "assert");
          const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$9.val, "value");
          const _p$33 = ` ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_replacement)} \n`;
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$34, "equal", [_tmp$35, _p$33]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$9, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$9, "length"), _M0FP36vectie14moondesk_2dweb6bridge3add(v_before, 1)]);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_t$9, "test", [_p$18, _p$19]);
        let _tmp$27;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$27 = _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$27, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$21 = _M0FP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__8(_cont_param, bindings$9, v_t$9, v_emit$8, v_source_inputs$9, v_active_surface$8, v_fixture$9, v_surface$7, v_editor$9, v_language$7, v_control$9, v_field$9, v_inspect$9, v_preview$9, v_reopen$9, _cont$9, _err_cont$9));
            let _bind$22;
            if (_bind$21.$tag === 1) {
              const _ok = _bind$21;
              _bind$22 = _ok._0;
            } else {
              const _err$2 = _bind$21;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$22 === undefined) {
              return;
            } else {
              const _Some = _bind$22;
              const _payload = _Some;
              _cont$9(_payload);
              return;
            }
          }
          _err_cont$9(_err);
        }, _err_cont$9);
        let _tmp$28;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$28 = _ok._0;
        } else {
          return _bind$20;
        }
        const _tmp$29 = _tmp$28;
        if (_tmp$29.$tag === 1) {
          const _Some = _tmp$29;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__8(_payload, bindings$9, v_t$9, v_emit$8, v_source_inputs$9, v_active_surface$8, v_fixture$9, v_surface$7, v_editor$9, v_language$7, v_control$9, v_field$9, v_inspect$9, v_preview$9, v_reopen$9, _cont$9, _err_cont$9);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 10: {
        const _State_10 = _state$2;
        const _err_cont$10 = _State_10._16;
        const _cont$10 = _State_10._15;
        const v_reopen$10 = _State_10._14;
        const v_preview$10 = _State_10._13;
        const v_inspect$10 = _State_10._12;
        const v_field$10 = _State_10._11;
        const v_control$10 = _State_10._10;
        const v_language$8 = _State_10._9;
        const v_editor$10 = _State_10._8;
        const v_surface$8 = _State_10._7;
        const v_fixture$10 = _State_10._6;
        const v_active_surface$9 = _State_10._5;
        const v_source_inputs$10 = _State_10._4;
        const v_emit$9 = _State_10._3;
        const v_t$10 = _State_10._2;
        const bindings$10 = _State_10._1;
        const _p$20 = "target changes and unavailable editors clear or invalidate review without editing";
        const _p$21 = () => {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen$10, []);
          const _p$22 = "/orders/0";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_inspect$10, [_p$22]);
          const _p$23 = "replace-open";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$10, [_p$23]), "click", []);
          const _p$24 = "null";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_preview$10, [_p$24]);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_editor$10.val, "disabled", true);
          const _tmp$30 = v_emit$9.val;
          const _p$25 = "scroll";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$30, [_p$25, v_editor$10.val]);
          const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$10, "assert");
          const _p$26 = "replacement";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$31, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$10, [_p$26]), "disabled"), true]);
          const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$10, "assert");
          const _p$27 = "replace-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$32, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$10, [_p$27]), "disabled"), true]);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_editor$10.val, "disabled", false);
          const _tmp$33 = v_emit$9.val;
          const _p$28 = "scroll";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$33, [_p$28, v_editor$10.val]);
          const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$10, "assert");
          const _p$29 = "replace-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$34, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$10, [_p$29]), "disabled"), true]);
          const _p$30 = "replace-review";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$10, [_p$30]), "click", []);
          const _p$31 = "/orders/1";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_inspect$10, [_p$31]);
          const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$10, "assert");
          const _p$32 = "replacement-section";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$35, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$10, [_p$32]), "hidden"), true]);
          const _tmp$36 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$10, "assert");
          const _p$33 = "replacement";
          const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$10, [_p$33]), "value");
          const _p$34 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$36, "equal", [_tmp$37, _p$34]);
          const _p$35 = "replace-open";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$10, [_p$35]), "click", []);
          const _p$36 = "[]";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_preview$10, [_p$36]);
          const _tmp$38 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_surface$8.val, "dataset");
          const _p$37 = "different.json";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$38, "sourcePath", _p$37);
          const _tmp$39 = v_emit$9.val;
          const _p$38 = "scroll";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$39, [_p$38, v_editor$10.val]);
          const _tmp$40 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$10, "assert");
          const _p$39 = "replacement-section";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$40, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$10, [_p$39]), "hidden"), true]);
          const _p$40 = "replace-open";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$10, [_p$40]), "click", []);
          const _p$41 = "null";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_preview$10, [_p$41]);
          const _tmp$41 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_surface$8.val, "dataset");
          const _p$42 = "different-book";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$41, "workspaceId", _p$42);
          const _tmp$42 = v_emit$9.val;
          const _p$43 = "scroll";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$42, [_p$43, v_editor$10.val]);
          const _tmp$43 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$10, "assert");
          const _p$44 = "replacement-section";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$43, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$10, [_p$44]), "hidden"), true]);
          const _p$45 = "replace-open";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$10, [_p$45]), "click", []);
          const _p$46 = "null";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_preview$10, [_p$46]);
          const _tmp$44 = v_language$8.val;
          const _p$47 = "Plain text";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$44, "textContent", _p$47);
          const _tmp$45 = v_emit$9.val;
          const _p$48 = "scroll";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$45, [_p$48, v_editor$10.val]);
          const _tmp$46 = v_language$8.val;
          const _p$49 = "JSON";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$46, "textContent", _p$49);
          const _tmp$47 = v_emit$9.val;
          const _p$50 = "scroll";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$47, [_p$50, v_editor$10.val]);
          const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$10, "assert");
          const _p$51 = "replacement-section";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$48, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$10, [_p$51]), "hidden"), true]);
          const _p$52 = "replace-open";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$10, [_p$52]), "click", []);
          const _p$53 = "null";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_preview$10, [_p$53]);
          const _p$54 = "replace-apply";
          const v_old_apply = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$10, [_p$54]);
          const v_before = _M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$10, "length");
          const _p$55 = "orders.json";
          const _p$56 = "{\"new\":false}";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen$10, [_p$55, _p$56]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_old_apply, "click", []);
          const _tmp$49 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$10, "assert");
          const _tmp$50 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$10.val, "value");
          const _p$57 = "{\"new\":false}";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$49, "equal", [_tmp$50, _p$57]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$10, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$10, "length"), v_before]);
          const _tmp$51 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$10, "assert");
          const _p$58 = "replacement-section";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$51, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$10, [_p$58]), "hidden"), true]);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_t$10, "test", [_p$20, _p$21]);
        let _tmp$30;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$30 = _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$30, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$23 = _M0FP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__9(_cont_param, bindings$10, v_t$10, v_emit$9, v_source_inputs$10, v_active_surface$9, v_fixture$10, v_surface$8, v_editor$10, v_language$8, v_control$10, v_field$10, v_inspect$10, v_preview$10, v_reopen$10, _cont$10, _err_cont$10));
            let _bind$24;
            if (_bind$23.$tag === 1) {
              const _ok = _bind$23;
              _bind$24 = _ok._0;
            } else {
              const _err$2 = _bind$23;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$24 === undefined) {
              return;
            } else {
              const _Some = _bind$24;
              const _payload = _Some;
              _cont$10(_payload);
              return;
            }
          }
          _err_cont$10(_err);
        }, _err_cont$10);
        let _tmp$31;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$31 = _ok._0;
        } else {
          return _bind$22;
        }
        const _tmp$32 = _tmp$31;
        if (_tmp$32.$tag === 1) {
          const _Some = _tmp$32;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2478State__9(_payload, bindings$10, v_t$10, v_emit$9, v_source_inputs$10, v_active_surface$9, v_fixture$10, v_surface$8, v_editor$10, v_language$8, v_control$10, v_field$10, v_inspect$10, v_preview$10, v_reopen$10, _cont$10, _err_cont$10);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 11: {
        const _State_11 = _state$2;
        const _err_cont$11 = _State_11._17;
        const _cont$11 = _State_11._16;
        const v_reopen$11 = _State_11._15;
        const v_preview$11 = _State_11._14;
        const v_input = _State_11._13;
        const v_inspect$11 = _State_11._12;
        const v_field$11 = _State_11._11;
        const v_control$11 = _State_11._10;
        const v_language$9 = _State_11._9;
        const v_editor$11 = _State_11._8;
        const v_surface$9 = _State_11._7;
        const v_fixture$11 = _State_11._6;
        const v_active_surface$10 = _State_11._5;
        const v_source_inputs$11 = _State_11._4;
        const v_emit$10 = _State_11._3;
        const v_t$11 = _State_11._2;
        const bindings$11 = _State_11._1;
        const _p$22 = "editing replacement or source requires a new preview before any apply";
        const _p$23 = () => {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen$11, []);
          const _p$24 = "/orders/0/details/paid";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_inspect$11, [_p$24]);
          const _p$25 = "replace-open";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$11, [_p$25]), "click", []);
          const _p$26 = "true";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_preview$11, [_p$26]);
          const _p$27 = "null";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_input, [_p$27]);
          const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$11, "assert");
          const _p$28 = "replace-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$33, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$11, [_p$28]), "disabled"), true]);
          const _p$29 = "replace-review";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$11, [_p$29]), "click", []);
          const _p$30 = "replacement";
          const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$11, [_p$30]);
          const _p$31 = "false";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$34, "value", _p$31);
          const v_before = _M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$11, "length");
          const _p$32 = "replace-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$11, [_p$32]), "click", []);
          const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$11, "assert");
          const _p$33 = "replacement-status";
          const _tmp$36 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$11, [_p$33]), "textContent");
          const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$34 = "changed";
          const _p$35 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$35, "match", [_tmp$36, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$37, [_p$34, _p$35])]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$11, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$11.val, "value"), v_fixture$11]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$11, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$11, "length"), v_before]);
          const _p$36 = "true";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_preview$11, [_p$36]);
          const _tmp$38 = v_editor$11.val;
          const _p$37 = "12.50";
          const _p$38 = "25.00";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$38, "value", _M0FP36vectie14moondesk_2dweb6bridge4call(v_fixture$11, "replace", [_p$37, _p$38]));
          const _tmp$39 = v_emit$10.val;
          const _p$39 = "input";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$39, [_p$39, v_editor$11.val]);
          const _tmp$40 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$11, "assert");
          const _p$40 = "replace-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$40, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$11, [_p$40]), "disabled"), true]);
          const _tmp$41 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$11, "assert");
          const _p$41 = "replacement";
          const _tmp$42 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$11, [_p$41]), "value");
          const _p$42 = "true";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$41, "equal", [_tmp$42, _p$42]);
          const _tmp$43 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$11, "assert");
          const _p$43 = "replacement-status";
          const _tmp$44 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$11, [_p$43]), "textContent");
          const _tmp$45 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$44 = "Draft or editor availability changed";
          const _p$45 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$43, "match", [_tmp$44, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$45, [_p$44, _p$45])]);
          const _p$46 = "replace-review";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$11, [_p$46]), "click", []);
          const _p$47 = "replace-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$11, [_p$47]), "click", []);
          const _tmp$46 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$11, "assert");
          const _tmp$47 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$11.val, "value");
          const _p$48 = "25.00";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$46, "ok", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$47, "includes", [_p$48])]);
          const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$11, "assert");
          const _tmp$49 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$11.val, "value");
          const _p$49 = "\"paid\": true";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$48, "ok", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$49, "includes", [_p$49])]);
          const _p$50 = "replace-open";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$11, [_p$50]), "click", []);
          const _p$51 = "null";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_preview$11, [_p$51]);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_editor$11.val, "value", v_fixture$11);
          const v_unchanged_count = _M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$11, "length");
          const _p$52 = "replace-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$11, [_p$52]), "click", []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$11, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$11.val, "value"), v_fixture$11]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$11, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$11, "length"), v_unchanged_count]);
          const _tmp$50 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$11, "assert");
          const _p$53 = "replace-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$50, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$11, [_p$53]), "disabled"), true]);
          const _tmp$51 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$11, "assert");
          const _p$54 = "status";
          const _tmp$52 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$11, [_p$54]), "textContent");
          const _tmp$53 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$55 = "Draft changed";
          const _p$56 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$51, "match", [_tmp$52, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$53, [_p$55, _p$56])]);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_t$11, "test", [_p$22, _p$23]);
        let _tmp$33;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$33 = _ok._0;
        } else {
          return _bind$23;
        }
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$33, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$25 = _M0FP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__10(_cont_param, bindings$11, v_t$11, v_emit$10, v_source_inputs$11, v_active_surface$10, v_fixture$11, v_surface$9, v_editor$11, v_language$9, v_control$11, v_field$11, v_inspect$11, v_preview$11, v_reopen$11, _cont$11, _err_cont$11));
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
              _cont$11(_payload);
              return;
            }
          }
          _err_cont$11(_err);
        }, _err_cont$11);
        let _tmp$34;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$34 = _ok._0;
        } else {
          return _bind$24;
        }
        const _tmp$35 = _tmp$34;
        if (_tmp$35.$tag === 1) {
          const _Some = _tmp$35;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__10(_payload, bindings$11, v_t$11, v_emit$10, v_source_inputs$11, v_active_surface$10, v_fixture$11, v_surface$9, v_editor$11, v_language$9, v_control$11, v_field$11, v_inspect$11, v_preview$11, v_reopen$11, _cont$11, _err_cont$11);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 12: {
        const _State_12 = _state$2;
        const _err_cont$12 = _State_12._17;
        const _cont$12 = _State_12._16;
        const v_reopen$12 = _State_12._15;
        const v_preview$12 = _State_12._14;
        const v_input$2 = _State_12._13;
        const v_inspect$12 = _State_12._12;
        const v_field$12 = _State_12._11;
        const v_control$12 = _State_12._10;
        const v_language$10 = _State_12._9;
        const v_editor$12 = _State_12._8;
        const v_surface$10 = _State_12._7;
        const v_fixture$12 = _State_12._6;
        const v_active_surface$11 = _State_12._5;
        const v_source_inputs$12 = _State_12._4;
        const v_emit$11 = _State_12._3;
        const v_t$12 = _State_12._2;
        const bindings$12 = _State_12._1;
        const _p$24 = "cancel and invalid replacement leave source and input history untouched; correction remains possible";
        const _p$25 = () => {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen$12, []);
          const _p$26 = "/orders/0/details";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_inspect$12, [_p$26]);
          const _p$27 = "replace-open";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$12, [_p$27]), "click", []);
          const v_before = _M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$12, "length");
          const _p$28 = "{\"paid\":true,}";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_preview$12, [_p$28]);
          const _tmp$36 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$12, "assert");
          const _p$29 = "replacement-status";
          const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$12, [_p$29]), "textContent");
          const _tmp$38 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$30 = "strict JSON value";
          const _p$31 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$36, "match", [_tmp$37, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$38, [_p$30, _p$31])]);
          const _tmp$39 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$12, "assert");
          const _p$32 = "replace-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$39, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$12, [_p$32]), "disabled"), true]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$12, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$12.val, "value"), v_fixture$12]);
          const _p$33 = "{\"paid\":true}";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_preview$12, [_p$33]);
          const _p$34 = "replace-cancel";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$12, [_p$34]), "click", []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$12, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$12.val, "value"), v_fixture$12]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$12, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$12, "length"), v_before]);
          const _tmp$40 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$12, "assert");
          const _p$35 = "replacement-section";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$40, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$12, [_p$35]), "hidden"), true]);
          const _tmp$41 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$12, "assert");
          const _p$36 = "replacement";
          const _tmp$42 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$12, [_p$36]), "value");
          const _p$37 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$41, "equal", [_tmp$42, _p$37]);
          const _p$38 = "replace-open";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$12, [_p$38]), "click", []);
          const _p$39 = "{\"paid\":true}";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_preview$12, [_p$39]);
          const _p$40 = "replace-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$12, [_p$40]), "click", []);
          const _tmp$43 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$12, "assert");
          const _tmp$44 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$12.val, "value");
          const _p$41 = "{ \"paid\": false, \"note\": \"\\u4e2D\" }";
          const _p$42 = "{\"paid\":true}";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$43, "equal", [_tmp$44, _M0FP36vectie14moondesk_2dweb6bridge4call(v_fixture$12, "replace", [_p$41, _p$42])]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$12, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$12, "length"), _M0FP36vectie14moondesk_2dweb6bridge3add(v_before, 1)]);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_t$12, "test", [_p$24, _p$25]);
        let _tmp$36;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _tmp$36 = _ok._0;
        } else {
          return _bind$25;
        }
        const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$36, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$27 = _M0FP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__11(_cont_param, bindings$12, v_t$12, v_emit$11, v_source_inputs$12, v_active_surface$11, v_fixture$12, v_surface$10, v_editor$12, v_language$10, v_control$12, v_field$12, v_inspect$12, v_input$2, v_preview$12, v_reopen$12, _cont$12, _err_cont$12));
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
              _cont$12(_payload);
              return;
            }
          }
          _err_cont$12(_err);
        }, _err_cont$12);
        let _tmp$37;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _tmp$37 = _ok._0;
        } else {
          return _bind$26;
        }
        const _tmp$38 = _tmp$37;
        if (_tmp$38.$tag === 1) {
          const _Some = _tmp$38;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__11(_payload, bindings$12, v_t$12, v_emit$11, v_source_inputs$12, v_active_surface$11, v_fixture$12, v_surface$10, v_editor$12, v_language$10, v_control$12, v_field$12, v_inspect$12, v_input$2, v_preview$12, v_reopen$12, _cont$12, _err_cont$12);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 13: {
        const _State_13 = _state$2;
        const _err_cont$13 = _State_13._18;
        const _cont$13 = _State_13._17;
        const v_reopen$13 = _State_13._16;
        const v_preview$13 = _State_13._15;
        const v_input$3 = _State_13._14;
        const v_inspect$13 = _State_13._13;
        const v_field$13 = _State_13._12;
        const v_control$13 = _State_13._11;
        const v_language$11 = _State_13._10;
        const v_editor$13 = _State_13._9;
        const v_surface$11 = _State_13._8;
        const v_fixture$13 = _State_13._7;
        const v_active_surface$12 = _State_13._6;
        const v_source_inputs$13 = _State_13._5;
        const v_emit$12 = _State_13._4;
        const v_downloads = _State_13._3;
        const v_t$13 = _State_13._2;
        const bindings$13 = _State_13._1;
        const _p$26 = "sample correction previews exact before/after then emits one editor edit; repeated apply does nothing";
        const _p$27 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$14, _err_cont$14) => {
          const _p$28 = "/orders/0/details/paid";
          const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_inspect$13, [_p$28]);
          if (_bind$27.$tag === 1) {
            const _ok = _bind$27;
            _ok._0;
          } else {
            return _bind$27;
          }
          const _p$29 = "replace-open";
          const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control$13, [_p$29]);
          let _tmp$39;
          if (_bind$28.$tag === 1) {
            const _ok = _bind$28;
            _tmp$39 = _ok._0;
          } else {
            return _bind$28;
          }
          const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$39, "click", []);
          if (_bind$29.$tag === 1) {
            const _ok = _bind$29;
            _ok._0;
          } else {
            return _bind$29;
          }
          const _tmp$40 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$13, "assert");
          const _p$30 = "replacement";
          const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_field$13, [_p$30]);
          let _tmp$41;
          if (_bind$30.$tag === 1) {
            const _ok = _bind$30;
            _tmp$41 = _ok._0;
          } else {
            return _bind$30;
          }
          const _tmp$42 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$41, "value");
          const _p$31 = "false";
          const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$40, "equal", [_tmp$42, _p$31]);
          if (_bind$31.$tag === 1) {
            const _ok = _bind$31;
            _ok._0;
          } else {
            return _bind$31;
          }
          const _tmp$43 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$13, "assert");
          const _p$32 = "replacement-section";
          const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_field$13, [_p$32]);
          let _tmp$44;
          if (_bind$32.$tag === 1) {
            const _ok = _bind$32;
            _tmp$44 = _ok._0;
          } else {
            return _bind$32;
          }
          const _bind$33 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$43, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$44, "hidden"), false]);
          if (_bind$33.$tag === 1) {
            const _ok = _bind$33;
            _ok._0;
          } else {
            return _bind$33;
          }
          const _tmp$45 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$13, "assert");
          const _tmp$46 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "activeElement");
          const _p$33 = "replacement";
          const _bind$34 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_field$13, [_p$33]);
          let _tmp$47;
          if (_bind$34.$tag === 1) {
            const _ok = _bind$34;
            _tmp$47 = _ok._0;
          } else {
            return _bind$34;
          }
          const _bind$35 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$45, "equal", [_tmp$46, _tmp$47]);
          if (_bind$35.$tag === 1) {
            const _ok = _bind$35;
            _ok._0;
          } else {
            return _bind$35;
          }
          const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$13, "assert");
          const _p$34 = "replace-apply";
          const _bind$36 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control$13, [_p$34]);
          let _tmp$49;
          if (_bind$36.$tag === 1) {
            const _ok = _bind$36;
            _tmp$49 = _ok._0;
          } else {
            return _bind$36;
          }
          const _bind$37 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$48, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$49, "disabled"), true]);
          if (_bind$37.$tag === 1) {
            const _ok = _bind$37;
            _ok._0;
          } else {
            return _bind$37;
          }
          const _p$35 = "replace-review";
          const _bind$38 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control$13, [_p$35]);
          let _tmp$50;
          if (_bind$38.$tag === 1) {
            const _ok = _bind$38;
            _tmp$50 = _ok._0;
          } else {
            return _bind$38;
          }
          const _bind$39 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$50, "click", []);
          if (_bind$39.$tag === 1) {
            const _ok = _bind$39;
            _ok._0;
          } else {
            return _bind$39;
          }
          const _tmp$51 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$13, "assert");
          const _p$36 = "replacement-status";
          const _bind$40 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_field$13, [_p$36]);
          let _tmp$52;
          if (_bind$40.$tag === 1) {
            const _ok = _bind$40;
            _tmp$52 = _ok._0;
          } else {
            return _bind$40;
          }
          const _tmp$53 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$52, "textContent");
          const _tmp$54 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$37 = "No change";
          const _p$38 = "";
          const _bind$41 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$51, "match", [_tmp$53, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$54, [_p$37, _p$38])]);
          if (_bind$41.$tag === 1) {
            const _ok = _bind$41;
            _ok._0;
          } else {
            return _bind$41;
          }
          const _tmp$55 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$13, "assert");
          const _p$39 = "replace-apply";
          const _bind$42 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control$13, [_p$39]);
          let _tmp$56;
          if (_bind$42.$tag === 1) {
            const _ok = _bind$42;
            _tmp$56 = _ok._0;
          } else {
            return _bind$42;
          }
          const _bind$43 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$55, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$56, "disabled"), true]);
          if (_bind$43.$tag === 1) {
            const _ok = _bind$43;
            _ok._0;
          } else {
            return _bind$43;
          }
          const _p$40 = " true ";
          const _bind$44 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_preview$13, [_p$40]);
          if (_bind$44.$tag === 1) {
            const _ok = _bind$44;
            _ok._0;
          } else {
            return _bind$44;
          }
          const _bind$45 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$13, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$13.val, "value"), v_fixture$13]);
          if (_bind$45.$tag === 1) {
            const _ok = _bind$45;
            _ok._0;
          } else {
            return _bind$45;
          }
          const _bind$46 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$13, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$13, "length"), 0]);
          if (_bind$46.$tag === 1) {
            const _ok = _bind$46;
            _ok._0;
          } else {
            return _bind$46;
          }
          const _bind$47 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$13, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_surface$11.val, "dataset"), "sourceRuntimeDirty"), _M0FP36vectie14moondesk_2dweb6bridge7missing]);
          if (_bind$47.$tag === 1) {
            const _ok = _bind$47;
            _ok._0;
          } else {
            return _bind$47;
          }
          const _tmp$57 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$13, "assert");
          const _p$41 = "replacement-before";
          const _bind$48 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_field$13, [_p$41]);
          let _tmp$58;
          if (_bind$48.$tag === 1) {
            const _ok = _bind$48;
            _tmp$58 = _ok._0;
          } else {
            return _bind$48;
          }
          const _tmp$59 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$58, "textContent");
          const _p$42 = "Before (boolean):\nfalse";
          const _bind$49 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$57, "equal", [_tmp$59, _p$42]);
          if (_bind$49.$tag === 1) {
            const _ok = _bind$49;
            _ok._0;
          } else {
            return _bind$49;
          }
          const _tmp$60 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$13, "assert");
          const _p$43 = "replacement-after";
          const _bind$50 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_field$13, [_p$43]);
          let _tmp$61;
          if (_bind$50.$tag === 1) {
            const _ok = _bind$50;
            _tmp$61 = _ok._0;
          } else {
            return _bind$50;
          }
          const _tmp$62 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$61, "textContent");
          const _p$44 = "After (boolean):\ntrue";
          const _bind$51 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$60, "equal", [_tmp$62, _p$44]);
          if (_bind$51.$tag === 1) {
            const _ok = _bind$51;
            _ok._0;
          } else {
            return _bind$51;
          }
          const _tmp$63 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$13, "assert");
          const _p$45 = "replacement-status";
          const _bind$52 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_field$13, [_p$45]);
          let _tmp$64;
          if (_bind$52.$tag === 1) {
            const _ok = _bind$52;
            _tmp$64 = _ok._0;
          } else {
            return _bind$52;
          }
          const _tmp$65 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$64, "textContent");
          const _tmp$66 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$46 = "\\/orders\\/0\\/details\\/paid";
          const _p$47 = "";
          const _bind$53 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$63, "match", [_tmp$65, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$66, [_p$46, _p$47])]);
          if (_bind$53.$tag === 1) {
            const _ok = _bind$53;
            _ok._0;
          } else {
            return _bind$53;
          }
          const _p$48 = "pointer";
          const _bind$54 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_field$13, [_p$48]);
          let _tmp$67;
          if (_bind$54.$tag === 1) {
            const _ok = _bind$54;
            _tmp$67 = _ok._0;
          } else {
            return _bind$54;
          }
          const _tmp$68 = _tmp$67;
          const _p$49 = "/orders/1/amount";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$68, "value", _p$49);
          const _p$50 = "replace-apply";
          const _bind$55 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control$13, [_p$50]);
          let _tmp$69;
          if (_bind$55.$tag === 1) {
            const _ok = _bind$55;
            _tmp$69 = _ok._0;
          } else {
            return _bind$55;
          }
          const _bind$56 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$69, "click", []);
          if (_bind$56.$tag === 1) {
            const _ok = _bind$56;
            _ok._0;
          } else {
            return _bind$56;
          }
          const _tmp$70 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$13, "assert");
          const _tmp$71 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$13.val, "value");
          const _p$51 = "\"paid\": false";
          const _p$52 = "\"paid\": true";
          const _bind$57 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_fixture$13, "replace", [_p$51, _p$52]);
          let _tmp$72;
          if (_bind$57.$tag === 1) {
            const _ok = _bind$57;
            _tmp$72 = _ok._0;
          } else {
            return _bind$57;
          }
          const _bind$58 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$70, "equal", [_tmp$71, _tmp$72]);
          if (_bind$58.$tag === 1) {
            const _ok = _bind$58;
            _ok._0;
          } else {
            return _bind$58;
          }
          const _bind$59 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$13, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$13, "length"), 1]);
          if (_bind$59.$tag === 1) {
            const _ok = _bind$59;
            _ok._0;
          } else {
            return _bind$59;
          }
          const _bind$60 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$13, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$13, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$13.val, "value")]);
          if (_bind$60.$tag === 1) {
            const _ok = _bind$60;
            _ok._0;
          } else {
            return _bind$60;
          }
          const _tmp$73 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$13, "assert");
          const _tmp$74 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_surface$11.val, "dataset"), "sourceRuntimeDirty");
          const _p$53 = "true";
          const _bind$61 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$73, "equal", [_tmp$74, _p$53]);
          if (_bind$61.$tag === 1) {
            const _ok = _bind$61;
            _ok._0;
          } else {
            return _bind$61;
          }
          const _tmp$75 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$13, "assert");
          const _bind$62 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$13.val, "value"), "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$13.val, "selectionStart"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$13.val, "selectionEnd")]);
          let _tmp$76;
          if (_bind$62.$tag === 1) {
            const _ok = _bind$62;
            _tmp$76 = _ok._0;
          } else {
            return _bind$62;
          }
          const _tmp$77 = _tmp$76;
          const _p$54 = "true";
          const _bind$63 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$75, "equal", [_tmp$77, _p$54]);
          if (_bind$63.$tag === 1) {
            const _ok = _bind$63;
            _ok._0;
          } else {
            return _bind$63;
          }
          const _tmp$78 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$13, "assert");
          const _p$55 = "replacement-section";
          const _bind$64 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_field$13, [_p$55]);
          let _tmp$79;
          if (_bind$64.$tag === 1) {
            const _ok = _bind$64;
            _tmp$79 = _ok._0;
          } else {
            return _bind$64;
          }
          const _bind$65 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$78, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$79, "hidden"), true]);
          if (_bind$65.$tag === 1) {
            const _ok = _bind$65;
            _ok._0;
          } else {
            return _bind$65;
          }
          const _tmp$80 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$13, "assert");
          const _p$56 = "status";
          const _bind$66 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_field$13, [_p$56]);
          let _tmp$81;
          if (_bind$66.$tag === 1) {
            const _ok = _bind$66;
            _tmp$81 = _ok._0;
          } else {
            return _bind$66;
          }
          const _tmp$82 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$81, "textContent");
          const _tmp$83 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$57 = "Replaced \\/orders\\/0\\/details\\/paid in the unsaved draft";
          const _p$58 = "";
          const _bind$67 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$80, "match", [_tmp$82, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$83, [_p$57, _p$58])]);
          if (_bind$67.$tag === 1) {
            const _ok = _bind$67;
            _ok._0;
          } else {
            return _bind$67;
          }
          const _p$59 = "replace-apply";
          const _bind$68 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control$13, [_p$59]);
          let _tmp$84;
          if (_bind$68.$tag === 1) {
            const _ok = _bind$68;
            _tmp$84 = _ok._0;
          } else {
            return _bind$68;
          }
          const _bind$69 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$84, "click", []);
          if (_bind$69.$tag === 1) {
            const _ok = _bind$69;
            _ok._0;
          } else {
            return _bind$69;
          }
          const _bind$70 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$13, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$13, "length"), 1]);
          if (_bind$70.$tag === 1) {
            const _ok = _bind$70;
            _ok._0;
          } else {
            return _bind$70;
          }
          const _p$60 = "download";
          const _bind$71 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control$13, [_p$60]);
          let _tmp$85;
          if (_bind$71.$tag === 1) {
            const _ok = _bind$71;
            _tmp$85 = _ok._0;
          } else {
            return _bind$71;
          }
          const _bind$72 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$85, "click", []);
          if (_bind$72.$tag === 1) {
            const _ok = _bind$72;
            _ok._0;
          } else {
            return _bind$72;
          }
          const _arg = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$13, "assert");
          const _tmp$86 = v_downloads.val;
          const _p$61 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
          const _bind$73 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$86, "at", [_p$61]);
          let _tmp$87;
          if (_bind$73.$tag === 1) {
            const _ok = _bind$73;
            _tmp$87 = _ok._0;
          } else {
            return _bind$73;
          }
          const _bind$74 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$87, "blob"), "text", []);
          let _tmp$88;
          if (_bind$74.$tag === 1) {
            const _ok = _bind$74;
            _tmp$88 = _ok._0;
          } else {
            return _bind$74;
          }
          const _bind$75 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$88, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$76 = _M0FP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs10initializeN16_2aasync__driverS898(new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2608State__0(_cont_param, _arg));
              let _tmp$89;
              if (_bind$76.$tag === 1) {
                const _ok = _bind$76;
                _tmp$89 = _ok._0;
              } else {
                const _err$2 = _bind$76;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$90 = _tmp$89;
              if (_tmp$90.$tag === 1) {
                const _Some = _tmp$90;
                const _payload = _Some._0;
                _cont$14(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$14(_err);
          }, _err_cont$14);
          let _tmp$89;
          if (_bind$75.$tag === 1) {
            const _ok = _bind$75;
            _tmp$89 = _ok._0;
          } else {
            return _bind$75;
          }
          const _tmp$90 = _tmp$89;
          if (_tmp$90.$tag === 1) {
            const _Some = _tmp$90;
            const _payload = _Some._0;
            return _M0FP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs10initializeN16_2aasync__driverS898(new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2608State__0(_payload, _arg));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        });
        const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_t$13, "test", [_p$26, _p$27]);
        let _tmp$39;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _tmp$39 = _ok._0;
        } else {
          return _bind$27;
        }
        const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$39, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$29 = _M0FP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__12(_cont_param, bindings$13, v_t$13, v_emit$12, v_source_inputs$13, v_active_surface$12, v_fixture$13, v_surface$11, v_editor$13, v_language$11, v_control$13, v_field$13, v_inspect$13, v_input$3, v_preview$13, v_reopen$13, _cont$13, _err_cont$13));
            let _bind$30;
            if (_bind$29.$tag === 1) {
              const _ok = _bind$29;
              _bind$30 = _ok._0;
            } else {
              const _err$2 = _bind$29;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$30 === undefined) {
              return;
            } else {
              const _Some = _bind$30;
              const _payload = _Some;
              _cont$13(_payload);
              return;
            }
          }
          _err_cont$13(_err);
        }, _err_cont$13);
        let _tmp$40;
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _tmp$40 = _ok._0;
        } else {
          return _bind$28;
        }
        const _tmp$41 = _tmp$40;
        if (_tmp$41.$tag === 1) {
          const _Some = _tmp$41;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__12(_payload, bindings$13, v_t$13, v_emit$12, v_source_inputs$13, v_active_surface$12, v_fixture$13, v_surface$11, v_editor$13, v_language$11, v_control$13, v_field$13, v_inspect$13, v_input$3, v_preview$13, v_reopen$13, _cont$13, _err_cont$13);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 14: {
        const _State_14 = _state$2;
        const _err_cont$14 = _State_14._18;
        const _cont$14 = _State_14._17;
        const v_reopen$14 = _State_14._16;
        const v_preview$14 = _State_14._15;
        const v_input$4 = _State_14._14;
        const v_inspect$14 = _State_14._13;
        const v_field$14 = _State_14._12;
        const v_control$14 = _State_14._11;
        const v_language$12 = _State_14._10;
        const v_editor$14 = _State_14._9;
        const v_surface$12 = _State_14._8;
        const v_fixture$14 = _State_14._7;
        const v_active_surface$13 = _State_14._6;
        const v_source_inputs$14 = _State_14._5;
        const v_emit$13 = _State_14._4;
        const v_downloads$2 = _State_14._3;
        const v_t$14 = _State_14._2;
        const bindings$14 = _State_14._1;
        const _p$28 = "removal previews and edits the installed draft and returns to parent";
        const _p$29 = () => {
          const _p$30 = "remove.json";
          const _p$31 = "{\"items\":[1e+02,-0,9007199254740993123]}";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen$14, [_p$30, _p$31]);
          const _p$32 = "/items/1";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_inspect$14, [_p$32]);
          const _p$33 = "remove-review";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$14, [_p$33]), "click", []);
          const _tmp$42 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$14, "assert");
          const _p$34 = "remove-preview";
          const _tmp$43 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$14, [_p$34]), "textContent");
          const _tmp$44 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$35 = "Before:";
          const _p$36 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$42, "match", [_tmp$43, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$44, [_p$35, _p$36])]);
          const v_count = _M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$14, "length");
          const _p$37 = "remove-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$14, [_p$37]), "click", []);
          const _tmp$45 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$14, "assert");
          const _tmp$46 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$14.val, "value");
          const _p$38 = "{\"items\":[1e+02,9007199254740993123]}";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$45, "equal", [_tmp$46, _p$38]);
          const _tmp$47 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$14, "assert");
          const _p$39 = "pointer";
          const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$14, [_p$39]), "value");
          const _p$40 = "/items";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$47, "equal", [_tmp$48, _p$40]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$14, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$14, "length"), _M0FP36vectie14moondesk_2dweb6bridge3add(v_count, 1)]);
          const _tmp$49 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$14, "assert");
          const _p$41 = "remove-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$49, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$14, [_p$41]), "disabled"), true]);
          const _p$42 = "/items/0";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_inspect$14, [_p$42]);
          const _p$43 = "remove-review";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$14, [_p$43]), "click", []);
          const _tmp$50 = v_editor$14.val;
          const _p$44 = "{\"items\":[5]}";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$50, "value", _p$44);
          const _tmp$51 = v_emit$13.val;
          const _p$45 = "input";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$51, [_p$45, v_editor$14.val]);
          const _tmp$52 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$14, "assert");
          const _p$46 = "remove-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$52, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$14, [_p$46]), "disabled"), true]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen$14, []);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_source_inputs$14, "length", 0);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_t$14, "test", [_p$28, _p$29]);
        let _tmp$42;
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _tmp$42 = _ok._0;
        } else {
          return _bind$29;
        }
        const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$42, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$31 = _M0FP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__13(_cont_param, bindings$14, v_t$14, v_downloads$2, v_emit$13, v_source_inputs$14, v_active_surface$13, v_fixture$14, v_surface$12, v_editor$14, v_language$12, v_control$14, v_field$14, v_inspect$14, v_input$4, v_preview$14, v_reopen$14, _cont$14, _err_cont$14));
            let _bind$32;
            if (_bind$31.$tag === 1) {
              const _ok = _bind$31;
              _bind$32 = _ok._0;
            } else {
              const _err$2 = _bind$31;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$32 === undefined) {
              return;
            } else {
              const _Some = _bind$32;
              const _payload = _Some;
              _cont$14(_payload);
              return;
            }
          }
          _err_cont$14(_err);
        }, _err_cont$14);
        let _tmp$43;
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _tmp$43 = _ok._0;
        } else {
          return _bind$30;
        }
        const _tmp$44 = _tmp$43;
        if (_tmp$44.$tag === 1) {
          const _Some = _tmp$44;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__13(_payload, bindings$14, v_t$14, v_downloads$2, v_emit$13, v_source_inputs$14, v_active_surface$13, v_fixture$14, v_surface$12, v_editor$14, v_language$12, v_control$14, v_field$14, v_inspect$14, v_input$4, v_preview$14, v_reopen$14, _cont$14, _err_cont$14);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 15: {
        const _State_15 = _state$2;
        const _err_cont$15 = _State_15._18;
        const _cont$15 = _State_15._17;
        const v_reopen$15 = _State_15._16;
        const v_preview$15 = _State_15._15;
        const v_input$5 = _State_15._14;
        const v_inspect$15 = _State_15._13;
        const v_field$15 = _State_15._12;
        const v_control$15 = _State_15._11;
        const v_language$13 = _State_15._10;
        const v_editor$15 = _State_15._9;
        const v_surface$13 = _State_15._8;
        const v_fixture$15 = _State_15._7;
        const v_active_surface$14 = _State_15._6;
        const v_source_inputs$15 = _State_15._5;
        const v_emit$14 = _State_15._4;
        const v_downloads$3 = _State_15._3;
        const v_t$15 = _State_15._2;
        const bindings$15 = _State_15._1;
        const _p$30 = "move cancel, changed fields, changed source and disabled editor keep draft intact";
        const _p$31 = () => {
          const _p$32 = "{\"steps\":[0,1]}";
          const v_raw = _p$32;
          const _p$33 = () => {
            const _p$34 = "creator.json";
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen$15, [_p$34, v_raw]);
            const _p$35 = "/steps/0";
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_inspect$15, [_p$35]);
            const _p$36 = "move-open";
            _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$15, [_p$36]), "click", []);
            const _p$37 = "move-position";
            const _tmp$45 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$15, [_p$37]);
            const _p$38 = "1";
            _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$45, "value", _p$38);
            const _tmp$46 = v_emit$14.val;
            const _p$39 = "input";
            const _p$40 = "move-position";
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$46, [_p$39, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$15, [_p$40])]);
            const _p$41 = "move-review";
            _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$15, [_p$41]), "click", []);
            return _M0FP36vectie14moondesk_2dweb6bridge7missing;
          };
          const v_prepare = _p$33;
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare, []);
          const _p$34 = "move-cancel";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$15, [_p$34]), "click", []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$15, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$15.val, "value"), v_raw]);
          const _tmp$45 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$15, "assert");
          const _p$35 = "move-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$45, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$15, [_p$35]), "disabled"), true]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare, []);
          const _p$36 = "move-position";
          const _tmp$46 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$15, [_p$36]);
          const _p$37 = "0";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$46, "value", _p$37);
          const _tmp$47 = v_emit$14.val;
          const _p$38 = "input";
          const _p$39 = "move-position";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$47, [_p$38, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$15, [_p$39])]);
          const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$15, "assert");
          const _p$40 = "move-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$48, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$15, [_p$40]), "disabled"), true]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare, []);
          const _p$41 = "move-position";
          const _tmp$49 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$15, [_p$41]);
          const _p$42 = "0";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$49, "value", _p$42);
          const _p$43 = "move-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$15, [_p$43]), "click", []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$15, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$15.val, "value"), v_raw]);
          const _tmp$50 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$15, "assert");
          const _p$44 = "move-status";
          const _tmp$51 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$15, [_p$44]), "textContent");
          const _tmp$52 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$45 = "changed";
          const _p$46 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$50, "match", [_tmp$51, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$52, [_p$45, _p$46])]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare, []);
          const _tmp$53 = v_editor$15.val;
          const _p$47 = "{\"steps\":[2,1]}";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$53, "value", _p$47);
          const _tmp$54 = v_emit$14.val;
          const _p$48 = "input";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$54, [_p$48, v_editor$15.val]);
          const _tmp$55 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$15, "assert");
          const _p$49 = "move-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$55, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$15, [_p$49]), "disabled"), true]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare, []);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_editor$15.val, "disabled", true);
          const _tmp$56 = v_emit$14.val;
          const _p$50 = "scroll";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$56, [_p$50, v_editor$15.val]);
          const _tmp$57 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$15, "assert");
          const _p$51 = "move-review";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$57, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$15, [_p$51]), "disabled"), true]);
          const _tmp$58 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$15, "assert");
          const _p$52 = "move-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$58, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$15, [_p$52]), "disabled"), true]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare, []);
          const _p$53 = "/steps/1";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_inspect$15, [_p$53]);
          const _tmp$59 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$15, "assert");
          const _p$54 = "move-section";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$59, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$15, [_p$54]), "hidden"), true]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare, []);
          const _tmp$60 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_surface$13.val, "dataset");
          const _p$55 = "other.json";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$60, "sourcePath", _p$55);
          const _tmp$61 = v_emit$14.val;
          const _p$56 = "scroll";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$61, [_p$56, v_editor$15.val]);
          const _tmp$62 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$15, "assert");
          const _p$57 = "move-section";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$62, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$15, [_p$57]), "hidden"), true]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen$15, []);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_source_inputs$15, "length", 0);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_t$15, "test", [_p$30, _p$31]);
        let _tmp$45;
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _tmp$45 = _ok._0;
        } else {
          return _bind$31;
        }
        const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$45, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$33 = _M0FP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__14(_cont_param, bindings$15, v_t$15, v_downloads$3, v_emit$14, v_source_inputs$15, v_active_surface$14, v_fixture$15, v_surface$13, v_editor$15, v_language$13, v_control$15, v_field$15, v_inspect$15, v_input$5, v_preview$15, v_reopen$15, _cont$15, _err_cont$15));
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
              _cont$15(_payload);
              return;
            }
          }
          _err_cont$15(_err);
        }, _err_cont$15);
        let _tmp$46;
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _tmp$46 = _ok._0;
        } else {
          return _bind$32;
        }
        const _tmp$47 = _tmp$46;
        if (_tmp$47.$tag === 1) {
          const _Some = _tmp$47;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__14(_payload, bindings$15, v_t$15, v_downloads$3, v_emit$14, v_source_inputs$15, v_active_surface$14, v_fixture$15, v_surface$13, v_editor$15, v_language$13, v_control$15, v_field$15, v_inspect$15, v_input$5, v_preview$15, v_reopen$15, _cont$15, _err_cont$15);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 16: {
        const _State_16 = _state$2;
        const _err_cont$16 = _State_16._18;
        const _cont$16 = _State_16._17;
        const v_reopen$16 = _State_16._16;
        const v_preview$16 = _State_16._15;
        const v_input$6 = _State_16._14;
        const v_inspect$16 = _State_16._13;
        const v_field$16 = _State_16._12;
        const v_control$16 = _State_16._11;
        const v_language$14 = _State_16._10;
        const v_editor$16 = _State_16._9;
        const v_surface$14 = _State_16._8;
        const v_fixture$16 = _State_16._7;
        const v_active_surface$15 = _State_16._6;
        const v_source_inputs$16 = _State_16._5;
        const v_emit$15 = _State_16._4;
        const v_downloads$4 = _State_16._3;
        const v_t$16 = _State_16._2;
        const bindings$16 = _State_16._1;
        const _p$32 = "move journey previews both locations, applies once and inspects shifted destination";
        const _p$33 = () => {
          const _p$34 = "creator.json";
          const _p$35 = "[1e+02,{\"steps\":[-0]}]";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen$16, [_p$34, _p$35]);
          const _p$36 = "/0";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_inspect$16, [_p$36]);
          const _p$37 = "move-open";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$16, [_p$37]), "click", []);
          const _p$38 = "move-destination";
          const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$16, [_p$38]);
          const _p$39 = "/1/steps";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$48, "value", _p$39);
          const _tmp$49 = v_emit$15.val;
          const _p$40 = "input";
          const _p$41 = "move-destination";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$49, [_p$40, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$16, [_p$41])]);
          const _p$42 = "move-position";
          const _tmp$50 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$16, [_p$42]);
          const _p$43 = "1";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$50, "value", _p$43);
          const _tmp$51 = v_emit$15.val;
          const _p$44 = "input";
          const _p$45 = "move-position";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$51, [_p$44, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$16, [_p$45])]);
          const _p$46 = "move-review";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$16, [_p$46]), "click", []);
          const _tmp$52 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$16, "assert");
          const _p$47 = "move-source";
          const _tmp$53 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$16, [_p$47]), "textContent");
          const _tmp$54 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$48 = "Source container before removal";
          const _p$49 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$52, "match", [_tmp$53, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$54, [_p$48, _p$49])]);
          const _tmp$55 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$16, "assert");
          const _p$50 = "move-destination-preview";
          const _tmp$56 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$16, [_p$50]), "textContent");
          const _tmp$57 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$51 = "After insertion \\(final\\)";
          const _p$52 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$55, "match", [_tmp$56, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$57, [_p$51, _p$52])]);
          const _tmp$58 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$16, "assert");
          const _tmp$59 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$16.val, "value");
          const _p$53 = "[1e+02,{\"steps\":[-0]}]";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$58, "equal", [_tmp$59, _p$53]);
          const v_count = _M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$16, "length");
          const _p$54 = "move-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$16, [_p$54]), "click", []);
          const _tmp$60 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$16, "assert");
          const _tmp$61 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$16.val, "value");
          const _p$55 = "[{\"steps\":[-0,1e+02]}]";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$60, "equal", [_tmp$61, _p$55]);
          const _tmp$62 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$16, "assert");
          const _p$56 = "pointer";
          const _tmp$63 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$16, [_p$56]), "value");
          const _p$57 = "/0/steps/1";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$62, "equal", [_tmp$63, _p$57]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$16, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$16, "length"), _M0FP36vectie14moondesk_2dweb6bridge3add(v_count, 1)]);
          const _tmp$64 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$16, "assert");
          const _p$58 = "move-section";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$64, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$16, [_p$58]), "hidden"), true]);
          const _p$59 = "move-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$16, [_p$59]), "click", []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$16, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$16, "length"), _M0FP36vectie14moondesk_2dweb6bridge3add(v_count, 1)]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen$16, []);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_source_inputs$16, "length", 0);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        const _bind$33 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_t$16, "test", [_p$32, _p$33]);
        let _tmp$48;
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          _tmp$48 = _ok._0;
        } else {
          return _bind$33;
        }
        const _bind$34 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$48, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$35 = _M0FP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__15(_cont_param, bindings$16, v_t$16, v_downloads$4, v_emit$15, v_source_inputs$16, v_active_surface$15, v_fixture$16, v_surface$14, v_editor$16, v_language$14, v_control$16, v_field$16, v_inspect$16, v_input$6, v_preview$16, v_reopen$16, _cont$16, _err_cont$16));
            let _bind$36;
            if (_bind$35.$tag === 1) {
              const _ok = _bind$35;
              _bind$36 = _ok._0;
            } else {
              const _err$2 = _bind$35;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$36 === undefined) {
              return;
            } else {
              const _Some = _bind$36;
              const _payload = _Some;
              _cont$16(_payload);
              return;
            }
          }
          _err_cont$16(_err);
        }, _err_cont$16);
        let _tmp$49;
        if (_bind$34.$tag === 1) {
          const _ok = _bind$34;
          _tmp$49 = _ok._0;
        } else {
          return _bind$34;
        }
        const _tmp$50 = _tmp$49;
        if (_tmp$50.$tag === 1) {
          const _Some = _tmp$50;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__15(_payload, bindings$16, v_t$16, v_downloads$4, v_emit$15, v_source_inputs$16, v_active_surface$15, v_fixture$16, v_surface$14, v_editor$16, v_language$14, v_control$16, v_field$16, v_inspect$16, v_input$6, v_preview$16, v_reopen$16, _cont$16, _err_cont$16);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 17: {
        const _State_17 = _state$2;
        const _err_cont$17 = _State_17._18;
        const _cont$17 = _State_17._17;
        const v_reopen$17 = _State_17._16;
        const v_preview$17 = _State_17._15;
        const v_input$7 = _State_17._14;
        const v_inspect$17 = _State_17._13;
        const v_field$17 = _State_17._12;
        const v_control$17 = _State_17._11;
        const v_language$15 = _State_17._10;
        const v_editor$17 = _State_17._9;
        const v_surface$15 = _State_17._8;
        const v_fixture$17 = _State_17._7;
        const v_active_surface$16 = _State_17._6;
        const v_source_inputs$17 = _State_17._5;
        const v_emit$16 = _State_17._4;
        const v_downloads$5 = _State_17._3;
        const v_t$17 = _State_17._2;
        const bindings$17 = _State_17._1;
        const _p$34 = "ordering cancellation, stale settings/source/pointer/identity, disabled and failed editor refuse safely";
        const _p$35 = () => {
          const _p$36 = "[{\"n\":2},{\"n\":1}]";
          const v_raw = _p$36;
          const _p$37 = () => {
            const _p$38 = "order.json";
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen$17, [_p$38, v_raw]);
            const _p$39 = "order-open";
            _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$17, [_p$39]), "click", []);
            const _p$40 = "field";
            const _p$41 = "/n";
            const _tmp$51 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$40, _p$41]);
            const _p$42 = "type";
            const _p$43 = "number";
            const _tmp$52 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$42, _p$43]);
            const _p$44 = "direction";
            const _p$45 = "asc";
            const _tmp$53 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$44, _p$45]);
            const _p$46 = "missing";
            const _p$47 = "error";
            const _bind$35 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$51, _tmp$52, _tmp$53, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$46, _p$47])]));
            const _bind$36 = _bind$35.len;
            const _bind$37 = _bind$35.buf;
            let _tmp$54 = 0;
            while (true) {
              const _ = _tmp$54;
              if (_ < _bind$36) {
                const item_13167 = _bind$37[_];
                const v_name = _M0FP36vectie14moondesk_2dweb6bridge3get(item_13167, "0");
                const v_value = _M0FP36vectie14moondesk_2dweb6bridge3get(item_13167, "1");
                const _p$48 = "order-";
                _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$17, [_M0FP36vectie14moondesk_2dweb6bridge3add(_p$48, v_name)]), "value", v_value);
                _tmp$54 = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _p$48 = "order-review";
            _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$17, [_p$48]), "click", []);
            const _tmp$55 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$17, "assert");
            const _p$49 = "order-apply";
            _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$55, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$17, [_p$49]), "disabled"), false]);
            return _M0FP36vectie14moondesk_2dweb6bridge7missing;
          };
          const v_prepare = _p$37;
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare, []);
          const _p$38 = "order-cancel";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$17, [_p$38]), "click", []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$17, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$17.val, "value"), v_raw]);
          const _tmp$51 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$17, "assert");
          const _p$39 = "order-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$51, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$17, [_p$39]), "disabled"), true]);
          const _p$40 = "field";
          const _p$41 = "type";
          const _p$42 = "direction";
          const _p$43 = "missing";
          const _bind$35 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$40, _p$41, _p$42, _p$43]));
          const _bind$36 = _bind$35.len;
          const _bind$37 = _bind$35.buf;
          let _tmp$52 = 0;
          while (true) {
            const _ = _tmp$52;
            if (_ < _bind$36) {
              const item_13548 = _bind$37[_];
              _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare, []);
              const _p$44 = "order-";
              const _tmp$53 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$17, [_M0FP36vectie14moondesk_2dweb6bridge3add(_p$44, item_13548)]);
              const _p$45 = "order-";
              const _tmp$54 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$17, [_M0FP36vectie14moondesk_2dweb6bridge3add(_p$45, item_13548)]), "value");
              const _p$46 = " ";
              _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$53, "value", _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$54, _p$46));
              const _tmp$55 = v_emit$16.val;
              const _p$47 = "input";
              const _p$48 = "order-";
              _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$55, [_p$47, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$17, [_M0FP36vectie14moondesk_2dweb6bridge3add(_p$48, item_13548)])]);
              const _tmp$56 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$17, "assert");
              const _p$49 = "order-apply";
              _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$56, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$17, [_p$49]), "disabled"), true]);
              _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare, []);
              const _p$50 = "order-";
              const _tmp$57 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$17, [_M0FP36vectie14moondesk_2dweb6bridge3add(_p$50, item_13548)]);
              const _p$51 = "order-";
              const _tmp$58 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$17, [_M0FP36vectie14moondesk_2dweb6bridge3add(_p$51, item_13548)]), "value");
              const _p$52 = " ";
              _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$57, "value", _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$58, _p$52));
              const _p$53 = "order-apply";
              _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$17, [_p$53]), "click", []);
              _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$17, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$17.val, "value"), v_raw]);
              const _tmp$59 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$17, "assert");
              const _p$54 = "order-status";
              const _tmp$60 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$17, [_p$54]), "textContent");
              const _tmp$61 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
              const _p$55 = "changed";
              const _p$56 = "";
              _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$59, "match", [_tmp$60, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$61, [_p$55, _p$56])]);
              _tmp$52 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare, []);
          const _tmp$53 = v_editor$17.val;
          const _p$44 = "[{\"n\":3},{\"n\":1}]";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$53, "value", _p$44);
          const _tmp$54 = v_emit$16.val;
          const _p$45 = "input";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$54, [_p$45, v_editor$17.val]);
          const _tmp$55 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$17, "assert");
          const _p$46 = "order-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$55, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$17, [_p$46]), "disabled"), true]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare, []);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_editor$17.val, "disabled", true);
          const _tmp$56 = v_emit$16.val;
          const _p$47 = "scroll";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$56, [_p$47, v_editor$17.val]);
          const _tmp$57 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$17, "assert");
          const _p$48 = "order-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$57, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$17, [_p$48]), "disabled"), true]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare, []);
          const _p$49 = "/0";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_inspect$17, [_p$49]);
          const _tmp$58 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$17, "assert");
          const _p$50 = "order-section";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$58, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$17, [_p$50]), "hidden"), true]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare, []);
          const _tmp$59 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_surface$15.val, "dataset");
          const _p$51 = "other.json";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$59, "sourcePath", _p$51);
          const _tmp$60 = v_emit$16.val;
          const _p$52 = "scroll";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$60, [_p$52, v_editor$17.val]);
          const _tmp$61 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$17, "assert");
          const _p$53 = "order-section";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$61, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$17, [_p$53]), "hidden"), true]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare, []);
          const v_count = _M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$17, "length");
          const _tmp$62 = v_editor$17.val;
          const _p$54 = () => {
            const _tmp$63 = v_editor$17.val;
            const _p$55 = "broken";
            _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$63, "value", _p$55);
            const _tmp$64 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
            const _p$56 = "simulated editor refusal";
            return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$64, [_p$56]));
          };
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$62, "setRangeText", _p$54);
          const _p$55 = "order-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$17, [_p$55]), "click", []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$17, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$17.val, "value"), v_raw]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$17, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$17, "length"), v_count]);
          const _tmp$63 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$17, "assert");
          const _p$56 = "order-status";
          const _tmp$64 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$17, [_p$56]), "textContent");
          const _tmp$65 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$57 = "refusal";
          const _p$58 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$63, "match", [_tmp$64, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$65, [_p$57, _p$58])]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare, []);
          const _tmp$66 = v_language$15.val;
          const _p$59 = "Markdown";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$66, "textContent", _p$59);
          const _tmp$67 = v_emit$16.val;
          const _p$60 = "scroll";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$67, [_p$60, v_editor$17.val]);
          const _tmp$68 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$17, "assert");
          const _p$61 = "order-section";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$68, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$17, [_p$61]), "hidden"), true]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen$17, []);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_source_inputs$17, "length", 0);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        const _bind$35 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_t$17, "test", [_p$34, _p$35]);
        let _tmp$51;
        if (_bind$35.$tag === 1) {
          const _ok = _bind$35;
          _tmp$51 = _ok._0;
        } else {
          return _bind$35;
        }
        const _bind$36 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$51, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$37 = _M0FP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__16(_cont_param, bindings$17, v_t$17, v_downloads$5, v_emit$16, v_source_inputs$17, v_active_surface$16, v_fixture$17, v_surface$15, v_editor$17, v_language$15, v_control$17, v_field$17, v_inspect$17, v_input$7, v_preview$17, v_reopen$17, _cont$17, _err_cont$17));
            let _bind$38;
            if (_bind$37.$tag === 1) {
              const _ok = _bind$37;
              _bind$38 = _ok._0;
            } else {
              const _err$2 = _bind$37;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$38 === undefined) {
              return;
            } else {
              const _Some = _bind$38;
              const _payload = _Some;
              _cont$17(_payload);
              return;
            }
          }
          _err_cont$17(_err);
        }, _err_cont$17);
        let _tmp$52;
        if (_bind$36.$tag === 1) {
          const _ok = _bind$36;
          _tmp$52 = _ok._0;
        } else {
          return _bind$36;
        }
        const _tmp$53 = _tmp$52;
        if (_tmp$53.$tag === 1) {
          const _Some = _tmp$53;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__16(_payload, bindings$17, v_t$17, v_downloads$5, v_emit$16, v_source_inputs$17, v_active_surface$16, v_fixture$17, v_surface$15, v_editor$17, v_language$15, v_control$17, v_field$17, v_inspect$17, v_input$7, v_preview$17, v_reopen$17, _cont$17, _err_cont$17);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 18: {
        const _State_18 = _state$2;
        const _err_cont$18 = _State_18._18;
        const _cont$18 = _State_18._17;
        const v_reopen$18 = _State_18._16;
        const v_preview$18 = _State_18._15;
        const v_input$8 = _State_18._14;
        const v_inspect$18 = _State_18._13;
        const v_field$18 = _State_18._12;
        const v_control$18 = _State_18._11;
        const v_language$16 = _State_18._10;
        const v_editor$18 = _State_18._9;
        const v_surface$16 = _State_18._8;
        const v_fixture$18 = _State_18._7;
        const v_active_surface$17 = _State_18._6;
        const v_source_inputs$18 = _State_18._5;
        const v_emit$17 = _State_18._4;
        const v_downloads$6 = _State_18._3;
        const v_t$18 = _State_18._2;
        const bindings$18 = _State_18._1;
        const _p$36 = "record ordering uses installed settings/preview/apply handlers and exactly one ordinary input";
        const _p$37 = () => {
          const _p$38 = "{\"steps\":[{\"n\":2,\"id\":\"\\u0061\"},{\"n\":1,\"id\":9007199254740993},{\"n\":1,\"id\":-0}]}";
          const v_raw = _p$38;
          const _p$39 = "ordering.json";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen$18, [_p$39, v_raw]);
          const _p$40 = "/steps";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_inspect$18, [_p$40]);
          const _p$41 = "order-open";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$18, [_p$41]), "click", []);
          const _p$42 = "field";
          const _p$43 = "/n";
          const _tmp$54 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$42, _p$43]);
          const _p$44 = "type";
          const _p$45 = "number";
          const _tmp$55 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$44, _p$45]);
          const _p$46 = "direction";
          const _p$47 = "asc";
          const _tmp$56 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$46, _p$47]);
          const _p$48 = "missing";
          const _p$49 = "error";
          const _bind$37 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$54, _tmp$55, _tmp$56, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$48, _p$49])]));
          const _bind$38 = _bind$37.len;
          const _bind$39 = _bind$37.buf;
          let _tmp$57 = 0;
          while (true) {
            const _ = _tmp$57;
            if (_ < _bind$38) {
              const item_11959 = _bind$39[_];
              const v_name = _M0FP36vectie14moondesk_2dweb6bridge3get(item_11959, "0");
              const v_value = _M0FP36vectie14moondesk_2dweb6bridge3get(item_11959, "1");
              const _p$50 = "order-";
              _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$18, [_M0FP36vectie14moondesk_2dweb6bridge3add(_p$50, v_name)]), "value", v_value);
              const _tmp$58 = v_emit$17.val;
              const _p$51 = "input";
              const _p$52 = "order-";
              _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$58, [_p$51, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$18, [_M0FP36vectie14moondesk_2dweb6bridge3add(_p$52, v_name)])]);
              _tmp$57 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _p$50 = "order-review";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$18, [_p$50]), "click", []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$18, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$18.val, "value"), v_raw]);
          const _tmp$58 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$18, "assert");
          const _p$51 = "order-status";
          const _tmp$59 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$18, [_p$51]), "textContent");
          const _tmp$60 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$52 = "1, 2, 0";
          const _p$53 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$58, "match", [_tmp$59, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$60, [_p$52, _p$53])]);
          const _tmp$61 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$18, "assert");
          const _p$54 = "order-preview";
          const _tmp$62 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$18, [_p$54]), "textContent");
          const _tmp$63 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$55 = "Before:";
          const _p$56 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$61, "match", [_tmp$62, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$63, [_p$55, _p$56])]);
          const v_count = _M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$18, "length");
          const _p$57 = "order-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$18, [_p$57]), "click", []);
          const _tmp$64 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$18, "assert");
          const _tmp$65 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$18.val, "value");
          const _p$58 = "{\"steps\":[{\"n\":1,\"id\":9007199254740993},{\"n\":1,\"id\":-0},{\"n\":2,\"id\":\"\\u0061\"}]}";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$64, "equal", [_tmp$65, _p$58]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$18, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$18, "length"), _M0FP36vectie14moondesk_2dweb6bridge3add(v_count, 1)]);
          const _tmp$66 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$18, "assert");
          const _tmp$67 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_surface$16.val, "dataset"), "sourceRuntimeDirty");
          const _p$59 = "true";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$66, "equal", [_tmp$67, _p$59]);
          const _tmp$68 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$18, "assert");
          const _p$60 = "pointer";
          const _tmp$69 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$18, [_p$60]), "value");
          const _p$61 = "/steps";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$68, "equal", [_tmp$69, _p$61]);
          const _tmp$70 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$18, "assert");
          const _p$62 = "order-section";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$70, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$18, [_p$62]), "hidden"), true]);
          const _p$63 = "order-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$18, [_p$63]), "click", []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$18, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$18, "length"), _M0FP36vectie14moondesk_2dweb6bridge3add(v_count, 1)]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen$18, []);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_source_inputs$18, "length", 0);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        const _bind$37 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_t$18, "test", [_p$36, _p$37]);
        let _tmp$54;
        if (_bind$37.$tag === 1) {
          const _ok = _bind$37;
          _tmp$54 = _ok._0;
        } else {
          return _bind$37;
        }
        const _bind$38 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$54, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$39 = _M0FP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__17(_cont_param, bindings$18, v_t$18, v_downloads$6, v_emit$17, v_source_inputs$18, v_active_surface$17, v_fixture$18, v_surface$16, v_editor$18, v_language$16, v_control$18, v_field$18, v_inspect$18, v_input$8, v_preview$18, v_reopen$18, _cont$18, _err_cont$18));
            let _bind$40;
            if (_bind$39.$tag === 1) {
              const _ok = _bind$39;
              _bind$40 = _ok._0;
            } else {
              const _err$2 = _bind$39;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$40 === undefined) {
              return;
            } else {
              const _Some = _bind$40;
              const _payload = _Some;
              _cont$18(_payload);
              return;
            }
          }
          _err_cont$18(_err);
        }, _err_cont$18);
        let _tmp$55;
        if (_bind$38.$tag === 1) {
          const _ok = _bind$38;
          _tmp$55 = _ok._0;
        } else {
          return _bind$38;
        }
        const _tmp$56 = _tmp$55;
        if (_tmp$56.$tag === 1) {
          const _Some = _tmp$56;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__17(_payload, bindings$18, v_t$18, v_downloads$6, v_emit$17, v_source_inputs$18, v_active_surface$17, v_fixture$18, v_surface$16, v_editor$18, v_language$16, v_control$18, v_field$18, v_inspect$18, v_input$8, v_preview$18, v_reopen$18, _cont$18, _err_cont$18);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 19: {
        const _State_19 = _state$2;
        const _err_cont$19 = _State_19._18;
        const _cont$19 = _State_19._17;
        const v_reopen$19 = _State_19._16;
        const v_preview$19 = _State_19._15;
        const v_input$9 = _State_19._14;
        const v_inspect$19 = _State_19._13;
        const v_field$19 = _State_19._12;
        const v_control$19 = _State_19._11;
        const v_language$17 = _State_19._10;
        const v_editor$19 = _State_19._9;
        const v_surface$17 = _State_19._8;
        const v_fixture$19 = _State_19._7;
        const v_active_surface$18 = _State_19._6;
        const v_source_inputs$19 = _State_19._5;
        const v_emit$18 = _State_19._4;
        const v_downloads$7 = _State_19._3;
        const v_t$19 = _State_19._2;
        const bindings$19 = _State_19._1;
        const _p$38 = "failed copy adapter restores exact original draft and selection without input";
        const _p$39 = () => {
          const _p$40 = "copy.json";
          const _p$41 = "[1,[]]";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen$19, [_p$40, _p$41]);
          const _p$42 = "/0";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_inspect$19, [_p$42]);
          const _p$43 = "copy-open";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$19, [_p$43]), "click", []);
          const _p$44 = "copy-destination";
          const _tmp$57 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$19, [_p$44]);
          const _p$45 = "/1";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$57, "value", _p$45);
          const _p$46 = "copy-review";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$19, [_p$46]), "click", []);
          const v_count = _M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$19, "length");
          const v_selection = _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$19.val, "selectionStart"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$19.val, "selectionEnd"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$19.val, "selectionDirection")]);
          const _tmp$58 = v_editor$19.val;
          const _p$47 = () => {
            const _tmp$59 = v_editor$19.val;
            const _p$48 = "partial";
            _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$59, "value", _p$48);
            const _tmp$60 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
            const _p$49 = "copy adapter refused";
            return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$60, [_p$49]));
          };
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$58, "setRangeText", _p$47);
          const _p$48 = "copy-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$19, [_p$48]), "click", []);
          const _tmp$59 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$19, "assert");
          const _tmp$60 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$19.val, "value");
          const _p$49 = "[1,[]]";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$59, "equal", [_tmp$60, _p$49]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$19, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$19, "length"), v_count]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$19, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$19.val, "selectionStart"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$19.val, "selectionEnd"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$19.val, "selectionDirection")]), v_selection]);
          const _tmp$61 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$19, "assert");
          const _p$50 = "copy-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$61, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$19, [_p$50]), "disabled"), true]);
          const _tmp$62 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$19, "assert");
          const _p$51 = "copy-status";
          const _tmp$63 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$19, [_p$51]), "textContent");
          const _tmp$64 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$52 = "adapter refused";
          const _p$53 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$62, "match", [_tmp$63, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$64, [_p$52, _p$53])]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen$19, []);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_source_inputs$19, "length", 0);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        const _bind$39 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_t$19, "test", [_p$38, _p$39]);
        let _tmp$57;
        if (_bind$39.$tag === 1) {
          const _ok = _bind$39;
          _tmp$57 = _ok._0;
        } else {
          return _bind$39;
        }
        const _bind$40 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$57, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$41 = _M0FP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__18(_cont_param, bindings$19, v_t$19, v_downloads$7, v_emit$18, v_source_inputs$19, v_active_surface$18, v_fixture$19, v_surface$17, v_editor$19, v_language$17, v_control$19, v_field$19, v_inspect$19, v_input$9, v_preview$19, v_reopen$19, _cont$19, _err_cont$19));
            let _bind$42;
            if (_bind$41.$tag === 1) {
              const _ok = _bind$41;
              _bind$42 = _ok._0;
            } else {
              const _err$2 = _bind$41;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$42 === undefined) {
              return;
            } else {
              const _Some = _bind$42;
              const _payload = _Some;
              _cont$19(_payload);
              return;
            }
          }
          _err_cont$19(_err);
        }, _err_cont$19);
        let _tmp$58;
        if (_bind$40.$tag === 1) {
          const _ok = _bind$40;
          _tmp$58 = _ok._0;
        } else {
          return _bind$40;
        }
        const _tmp$59 = _tmp$58;
        if (_tmp$59.$tag === 1) {
          const _Some = _tmp$59;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__18(_payload, bindings$19, v_t$19, v_downloads$7, v_emit$18, v_source_inputs$19, v_active_surface$18, v_fixture$19, v_surface$17, v_editor$19, v_language$17, v_control$19, v_field$19, v_inspect$19, v_input$9, v_preview$19, v_reopen$19, _cont$19, _err_cont$19);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 20: {
        const _State_20 = _state$2;
        const _err_cont$20 = _State_20._18;
        const _cont$20 = _State_20._17;
        const v_reopen$20 = _State_20._16;
        const v_preview$20 = _State_20._15;
        const v_input$10 = _State_20._14;
        const v_inspect$20 = _State_20._13;
        const v_field$20 = _State_20._12;
        const v_control$20 = _State_20._11;
        const v_language$18 = _State_20._10;
        const v_editor$20 = _State_20._9;
        const v_surface$18 = _State_20._8;
        const v_fixture$20 = _State_20._7;
        const v_active_surface$19 = _State_20._6;
        const v_source_inputs$20 = _State_20._5;
        const v_emit$19 = _State_20._4;
        const v_downloads$8 = _State_20._3;
        const v_t$20 = _State_20._2;
        const bindings$20 = _State_20._1;
        const _p$40 = "root snapshot copy reports shortened preview and applies complete value";
        const _p$41 = () => {
          const _p$42 = "{\"items\":[],\"text\":\"";
          const _p$43 = "x";
          const _tmp$60 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$42, _M0FP36vectie14moondesk_2dweb6bridge4call(_p$43, "repeat", [4500]));
          const _p$44 = "\"}";
          const v_raw = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$60, _p$44);
          const _p$45 = "copy.json";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen$20, [_p$45, v_raw]);
          const _p$46 = "copy-open";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$20, [_p$46]), "click", []);
          const _p$47 = "copy-destination";
          const _tmp$61 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$20, [_p$47]);
          const _p$48 = "/items";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$61, "value", _p$48);
          const _p$49 = "copy-review";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$20, [_p$49]), "click", []);
          const _tmp$62 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$20, "assert");
          const _p$50 = "copy-status";
          const _tmp$63 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$20, [_p$50]), "textContent");
          const _tmp$64 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$51 = "shortened";
          const _p$52 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$62, "match", [_tmp$63, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$64, [_p$51, _p$52])]);
          const _tmp$65 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$20, "assert");
          const _p$53 = "copy-status";
          const _tmp$66 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$20, [_p$53]), "textContent");
          const _tmp$67 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$54 = "\\(root\\)";
          const _p$55 = "";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$65, "match", [_tmp$66, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$67, [_p$54, _p$55])]);
          const v_count = _M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$20, "length");
          const _p$56 = "copy-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$20, [_p$56]), "click", []);
          const _tmp$68 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$20, "assert");
          const _tmp$69 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$20.val, "value");
          const _p$57 = "{\"items\":[";
          const _tmp$70 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$57, v_raw);
          const _p$58 = "],\"text\":\"";
          const _tmp$71 = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$70, _p$58);
          const _p$59 = "x";
          const _tmp$72 = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$71, _M0FP36vectie14moondesk_2dweb6bridge4call(_p$59, "repeat", [4500]));
          const _p$60 = "\"}";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$68, "equal", [_tmp$69, _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$72, _p$60)]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$20, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs$20, "length"), _M0FP36vectie14moondesk_2dweb6bridge3add(v_count, 1)]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen$20, []);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_source_inputs$20, "length", 0);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        const _bind$41 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_t$20, "test", [_p$40, _p$41]);
        let _tmp$60;
        if (_bind$41.$tag === 1) {
          const _ok = _bind$41;
          _tmp$60 = _ok._0;
        } else {
          return _bind$41;
        }
        const _bind$42 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$60, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$43 = _M0FP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__19(_cont_param, bindings$20, v_t$20, v_downloads$8, v_emit$19, v_source_inputs$20, v_active_surface$19, v_fixture$20, v_surface$18, v_editor$20, v_language$18, v_control$20, v_field$20, v_inspect$20, v_input$10, v_preview$20, v_reopen$20, _cont$20, _err_cont$20));
            let _bind$44;
            if (_bind$43.$tag === 1) {
              const _ok = _bind$43;
              _bind$44 = _ok._0;
            } else {
              const _err$2 = _bind$43;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$44 === undefined) {
              return;
            } else {
              const _Some = _bind$44;
              const _payload = _Some;
              _cont$20(_payload);
              return;
            }
          }
          _err_cont$20(_err);
        }, _err_cont$20);
        let _tmp$61;
        if (_bind$42.$tag === 1) {
          const _ok = _bind$42;
          _tmp$61 = _ok._0;
        } else {
          return _bind$42;
        }
        const _tmp$62 = _tmp$61;
        if (_tmp$62.$tag === 1) {
          const _Some = _tmp$62;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__19(_payload, bindings$20, v_t$20, v_downloads$8, v_emit$19, v_source_inputs$20, v_active_surface$19, v_fixture$20, v_surface$18, v_editor$20, v_language$18, v_control$20, v_field$20, v_inspect$20, v_input$10, v_preview$20, v_reopen$20, _cont$20, _err_cont$20);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      default: {
        const _State_21 = _state$2;
        const _err_cont$21 = _State_21._18;
        const _cont$21 = _State_21._17;
        const v_reopen$21 = _State_21._16;
        const v_preview$21 = _State_21._15;
        const v_input$11 = _State_21._14;
        const v_inspect$21 = _State_21._13;
        const v_field$21 = _State_21._12;
        const v_control$21 = _State_21._11;
        const v_language$19 = _State_21._10;
        const v_editor$21 = _State_21._9;
        const v_surface$19 = _State_21._8;
        const v_fixture$21 = _State_21._7;
        const v_active_surface$20 = _State_21._6;
        const v_source_inputs$21 = _State_21._5;
        const v_emit$20 = _State_21._4;
        const v_downloads$9 = _State_21._3;
        const v_t$21 = _State_21._2;
        const bindings$21 = _State_21._1;
        const _p$42 = "copy cancellation, changed review inputs, draft, identity and availability invalidate review";
        const _p$43 = () => {
          const _p$44 = "[1e+02,[]]";
          const v_raw = _p$44;
          const _p$45 = () => {
            const _p$46 = "copy.json";
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen$21, [_p$46, v_raw]);
            const _p$47 = "/0";
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_inspect$21, [_p$47]);
            const _p$48 = "copy-open";
            _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$21, [_p$48]), "click", []);
            const _p$49 = "copy-destination";
            const _tmp$63 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$21, [_p$49]);
            const _p$50 = "/1";
            _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$63, "value", _p$50);
            const _p$51 = "copy-review";
            _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$21, [_p$51]), "click", []);
            const _tmp$64 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$21, "assert");
            const _p$52 = "copy-apply";
            _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$64, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$21, [_p$52]), "disabled"), false]);
            return _M0FP36vectie14moondesk_2dweb6bridge7missing;
          };
          const v_prepare = _p$45;
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare, []);
          const _p$46 = "copy-cancel";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$21, [_p$46]), "click", []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$21, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$21.val, "value"), v_raw]);
          const _tmp$63 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$21, "assert");
          const _p$47 = "copy-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$63, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$21, [_p$47]), "disabled"), true]);
          const _p$48 = "destination";
          const _p$49 = "key";
          const _p$50 = "position";
          const _bind$43 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$48, _p$49, _p$50]));
          const _bind$44 = _bind$43.len;
          const _bind$45 = _bind$43.buf;
          let _tmp$64 = 0;
          while (true) {
            const _ = _tmp$64;
            if (_ < _bind$44) {
              const item_8645 = _bind$45[_];
              _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare, []);
              const _p$51 = "copy-";
              const _tmp$65 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$21, [_M0FP36vectie14moondesk_2dweb6bridge3add(_p$51, item_8645)]);
              const _p$52 = "copy-";
              const _tmp$66 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$21, [_M0FP36vectie14moondesk_2dweb6bridge3add(_p$52, item_8645)]), "value");
              const _p$53 = " ";
              _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$65, "value", _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$66, _p$53));
              const _tmp$67 = v_emit$20.val;
              const _p$54 = "input";
              const _p$55 = "copy-";
              _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$67, [_p$54, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$21, [_M0FP36vectie14moondesk_2dweb6bridge3add(_p$55, item_8645)])]);
              const _tmp$68 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$21, "assert");
              const _p$56 = "copy-apply";
              _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$68, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$21, [_p$56]), "disabled"), true]);
              _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare, []);
              const _p$57 = "copy-";
              const _tmp$69 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$21, [_M0FP36vectie14moondesk_2dweb6bridge3add(_p$57, item_8645)]);
              const _p$58 = "copy-";
              const _tmp$70 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$21, [_M0FP36vectie14moondesk_2dweb6bridge3add(_p$58, item_8645)]), "value");
              const _p$59 = " ";
              _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$69, "value", _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$70, _p$59));
              const _p$60 = "copy-apply";
              _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$21, [_p$60]), "click", []);
              _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$21, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$21.val, "value"), v_raw]);
              const _tmp$71 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$21, "assert");
              const _p$61 = "copy-status";
              const _tmp$72 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$21, [_p$61]), "textContent");
              const _tmp$73 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
              const _p$62 = "changed";
              const _p$63 = "";
              _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$71, "match", [_tmp$72, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$73, [_p$62, _p$63])]);
              _tmp$64 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare, []);
          const _tmp$65 = v_editor$21.val;
          const _p$51 = "[2,[]]";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$65, "value", _p$51);
          const _tmp$66 = v_emit$20.val;
          const _p$52 = "input";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$66, [_p$52, v_editor$21.val]);
          const _tmp$67 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$21, "assert");
          const _p$53 = "copy-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$67, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$21, [_p$53]), "disabled"), true]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare, []);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_editor$21.val, "disabled", true);
          const _tmp$68 = v_emit$20.val;
          const _p$54 = "scroll";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$68, [_p$54, v_editor$21.val]);
          const _tmp$69 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$21, "assert");
          const _p$55 = "copy-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$69, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$21, [_p$55]), "disabled"), true]);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_editor$21.val, "disabled", false);
          const _tmp$70 = v_emit$20.val;
          const _p$56 = "scroll";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$70, [_p$56, v_editor$21.val]);
          const _tmp$71 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$21, "assert");
          const _p$57 = "copy-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$71, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$21, [_p$57]), "disabled"), true]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare, []);
          const _p$58 = "/1";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_inspect$21, [_p$58]);
          const _tmp$72 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$21, "assert");
          const _p$59 = "copy-section";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$72, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$21, [_p$59]), "hidden"), true]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare, []);
          const _tmp$73 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_surface$19.val, "dataset");
          const _p$60 = "other.json";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$73, "sourcePath", _p$60);
          const _tmp$74 = v_emit$20.val;
          const _p$61 = "scroll";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$74, [_p$61, v_editor$21.val]);
          const _tmp$75 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$21, "assert");
          const _p$62 = "copy-section";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$75, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$21, [_p$62]), "hidden"), true]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare, []);
          const _tmp$76 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_surface$19.val, "dataset");
          const _p$63 = "other-book";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$76, "workspaceId", _p$63);
          const _tmp$77 = v_emit$20.val;
          const _p$64 = "scroll";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$77, [_p$64, v_editor$21.val]);
          const _tmp$78 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$21, "assert");
          const _p$65 = "copy-section";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$78, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$21, [_p$65]), "hidden"), true]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare, []);
          const _tmp$79 = v_language$19.val;
          const _p$66 = "Markdown";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$79, "textContent", _p$66);
          const _tmp$80 = v_emit$20.val;
          const _p$67 = "scroll";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$80, [_p$67, v_editor$21.val]);
          const _tmp$81 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$21, "assert");
          const _p$68 = "copy-section";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$81, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$21, [_p$68]), "hidden"), true]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare, []);
          const _p$69 = "copy-destination";
          const _tmp$82 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field$21, [_p$69]);
          const _p$70 = "/0";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$82, "value", _p$70);
          const _p$71 = "copy-review";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$21, [_p$71]), "click", []);
          const _tmp$83 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$21, "assert");
          const _p$72 = "copy-apply";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$83, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control$21, [_p$72]), "disabled"), true]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$21, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$21.val, "value"), v_raw]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen$21, []);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_source_inputs$21, "length", 0);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        const _bind$43 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_t$21, "test", [_p$42, _p$43]);
        let _tmp$63;
        if (_bind$43.$tag === 1) {
          const _ok = _bind$43;
          _tmp$63 = _ok._0;
        } else {
          return _bind$43;
        }
        const _bind$44 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$63, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$45 = _M0FP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__20(_cont_param, bindings$21, v_t$21, v_downloads$9, v_emit$20, v_source_inputs$21, v_active_surface$20, v_fixture$21, v_surface$19, v_editor$21, v_language$19, v_control$21, v_field$21, v_inspect$21, v_input$11, v_preview$21, v_reopen$21, _cont$21, _err_cont$21));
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
              _cont$21(_payload);
              return;
            }
          }
          _err_cont$21(_err);
        }, _err_cont$21);
        let _tmp$64;
        if (_bind$44.$tag === 1) {
          const _ok = _bind$44;
          _tmp$64 = _ok._0;
        } else {
          return _bind$44;
        }
        const _tmp$65 = _tmp$64;
        if (_tmp$65.$tag === 1) {
          const _Some = _tmp$65;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__20(_payload, bindings$21, v_t$21, v_downloads$9, v_emit$20, v_source_inputs$21, v_active_surface$20, v_fixture$21, v_surface$19, v_editor$21, v_language$19, v_control$21, v_field$21, v_inspect$21, v_input$11, v_preview$21, v_reopen$21, _cont$21, _err_cont$21);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs10initialize(bindings) {
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$2 = "installed source editor reviews and applies JSON replacements through one draft input event";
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
      const object_755 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_755, "target", v_target);
      const _p$7 = "";
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_755, "key", _p$7);
      const _p$8 = () => {
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_755, "prevented", true);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_755, "preventDefault", _p$8);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_755, v_rest]);
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(v_listeners, "get", [v_type]), () => _M0FP36vectie14moondesk_2dweb6bridge4list([])));
      const _bind$6 = _bind$5.len;
      const _bind$7 = _bind$5.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$6) {
          const item_829 = _bind$7[_];
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(item_829, [object_755]);
          _tmp$4 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return object_755;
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
      const instance_1003 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "create", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "prototype")]);
      const _p$6 = (v_key, v_value) => {
        _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_1003, "attrs"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_key), v_value);
        const _p$7 = "data-";
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_key, "startsWith", [_p$7]))) {
          _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_1003, "dataset"), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_dataset_key.val, [v_key])), v_value);
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1003, "setAttribute", _p$6);
      const _p$7 = (v_key) => {
        _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_1003, "attrs"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_key));
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1003, "removeAttribute", _p$7);
      const _p$8 = (v_nodes) => {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_nodes);
        const _bind$6 = _bind$5.len;
        const _bind$7 = _bind$5.buf;
        let _tmp$4 = 0;
        while (true) {
          const _ = _tmp$4;
          if (_ < _bind$6) {
            const item_1493 = _bind$7[_];
            _M0FP36vectie14moondesk_2dweb6bridge3put(item_1493, "parentElement", instance_1003);
            _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_1003, "children"), "push", [item_1493]);
            _tmp$4 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1003, "append", _M0FP36vectie14moondesk_2dweb6bridge8variadic(_p$8));
      const _p$9 = (v_nodes) => {
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1003, "children", _M0FP36vectie14moondesk_2dweb6bridge4list([]));
        _M0FP36vectie14moondesk_2dweb6bridge4call(instance_1003, "append", _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_nodes])]));
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1003, "replaceChildren", _M0FP36vectie14moondesk_2dweb6bridge8variadic(_p$9));
      const _p$10 = () => {
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(instance_1003, "parentElement");
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_1003, "parentElement"), "children");
        const _p$11 = (v_child) => {
          const _p$12 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_child, instance_1003);
          return _p$12;
        };
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$4, "children", _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "filter", [_p$11]));
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1003, "isConnected", false);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1003, "remove", _p$10);
      const _p$11 = (v_selector) => {
        const _p$12 = ".source-editor";
        const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_selector, _p$12);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$13)) {
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(instance_1003, "className");
          const _p$14 = "source-editor";
          const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$14);
          return _p$15;
        }
        const _p$14 = "code";
        const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_selector, _p$14);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$15)) {
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(instance_1003, "tagName");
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
          v_value = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_1003, "dataset"), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_dataset_key.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_match, _M0FP36vectie14moondesk_2dweb6bridge4text(1))])));
        } else {
          v_value = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_1003, "attrs"), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_match, _M0FP36vectie14moondesk_2dweb6bridge4text(1))));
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
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1003, "matches", _p$11);
      const _p$12 = (v_selector) => _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(instance_1003, "matches", [v_selector])) ? instance_1003 : _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_1003, "parentElement"), "closest", [v_selector]), () => _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1003, "closest", _p$12);
      const _p$13 = (v_selector) => {
        const _p$14 = " ";
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_selector, "includes", [_p$14]))) {
          const _p$15 = " ";
          const group_2438 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_selector, "split", [_p$15]);
          const v_first = _M0FP36vectie14moondesk_2dweb6bridge3get(group_2438, "0");
          const v_second = _M0FP36vectie14moondesk_2dweb6bridge3get(group_2438, "1");
          return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge4call(instance_1003, "querySelector", [v_first]), "querySelectorAll", [v_second]), () => _M0FP36vectie14moondesk_2dweb6bridge4list([]));
        }
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(instance_1003, "children");
        const _p$15 = (v_child) => _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_child, "matches", [v_selector])) ? _M0FP36vectie14moondesk_2dweb6bridge4list([v_child]) : _M0FP36vectie14moondesk_2dweb6bridge4list([])]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_child, "querySelectorAll", [v_selector])])]));
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "flatMap", [_p$15]);
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1003, "querySelectorAll", _p$13);
      const _p$14 = (v_selector) => _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(instance_1003, "querySelectorAll", [v_selector]), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), () => _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1003, "querySelector", _p$14);
      const _p$15 = () => {
        _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "activeElement", instance_1003);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1003, "focus", _p$15);
      const _p$16 = () => {
        const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_1003, "disabled"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$17)) {
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(instance_1003, "tagName");
          const _p$18 = "a";
          const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$18);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$19)) {
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_downloads.val, "push", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(instance_1003, "download") }, { _0: "blob", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(v_blobs.val, "get", [_M0FP36vectie14moondesk_2dweb6bridge3get(instance_1003, "href")]) }], 2))]);
          } else {
            const _tmp$5 = v_emit.val;
            const _p$20 = "click";
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_p$20, instance_1003]);
          }
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1003, "click", _p$16);
      const _p$17 = (v_event) => {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_emit.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "type"), instance_1003]);
        return true;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1003, "dispatchEvent", _p$17);
      const _p$18 = (arg_0) => {
        const v_tag = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => {
          const _p$19 = "div";
          return _p$19;
        });
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1003, "tagName", v_tag);
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1003, "dataset", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1003, "children", _M0FP36vectie14moondesk_2dweb6bridge4list([]));
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1003, "attrs", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1003, "style", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
        const _p$19 = "";
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1003, "textContent", _p$19);
        const _p$20 = "";
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1003, "className", _p$20);
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1003, "disabled", false);
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1003, "isConnected", true);
        const _p$21 = () => _M0FP36vectie14moondesk_2dweb6bridge7missing;
        const _tmp$4 = { _0: "toggle", _1: _p$21 };
        const _p$22 = () => _M0FP36vectie14moondesk_2dweb6bridge7missing;
        const _tmp$5 = { _0: "add", _1: _p$22 };
        const _p$23 = () => _M0FP36vectie14moondesk_2dweb6bridge7missing;
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_1003, "classList", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, { _0: "remove", _1: _p$23 }], 3)));
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_p$18, arguments$$);
      return instance_1003;
    }, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    v__input.val = _M0FP36vectie14moondesk_2dweb6bridge15factory_2einner((arguments$$) => {
      const _tmp$4 = v__element.val;
      const _p$6 = () => {
        const _p$7 = "input";
        return _M0FP36vectie14moondesk_2dweb6bridge4list([_p$7]);
      };
      const instance_3037 = _M0FP36vectie14moondesk_2dweb6bridge17inherit__instance(_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_p$6, arguments$$));
      const _p$7 = () => {
        const _p$8 = "";
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3037, "value", _p$8);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_p$7, arguments$$);
      return instance_3037;
    }, v__element.val);
    v__button.val = _M0FP36vectie14moondesk_2dweb6bridge15factory_2einner((arguments$$) => {
      const _tmp$4 = v__element.val;
      const _p$6 = () => {
        const _p$7 = "button";
        return _M0FP36vectie14moondesk_2dweb6bridge4list([_p$7]);
      };
      const instance_3121 = _M0FP36vectie14moondesk_2dweb6bridge17inherit__instance(_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_p$6, arguments$$));
      const _p$7 = () => _M0FP36vectie14moondesk_2dweb6bridge7missing;
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_p$7, arguments$$);
      return instance_3121;
    }, v__element.val);
    v__textarea.val = _M0FP36vectie14moondesk_2dweb6bridge15factory_2einner((arguments$$) => {
      const _tmp$4 = v__element.val;
      const _p$6 = () => {
        const _p$7 = "textarea";
        return _M0FP36vectie14moondesk_2dweb6bridge4list([_p$7]);
      };
      const instance_3190 = _M0FP36vectie14moondesk_2dweb6bridge17inherit__instance(_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_p$6, arguments$$));
      const _p$7 = (v_value, v_start, v_end) => {
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3190, "value", _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_3190, "value"), "slice", [0, v_start]), v_value), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_3190, "value"), "slice", [v_end])));
        _M0FP36vectie14moondesk_2dweb6bridge4call(instance_3190, "setSelectionRange", [v_start, _M0FP36vectie14moondesk_2dweb6bridge3add(v_start, _M0FP36vectie14moondesk_2dweb6bridge3get(v_value, "length"))]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3190, "setRangeText", _p$7);
      const _p$8 = (v_start, v_end, arg_2) => {
        const v_direction = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_2, () => {
          const _p$9 = "none";
          return _p$9;
        });
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3190, "selectionStart", v_start);
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3190, "selectionEnd", v_end);
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3190, "selectionDirection", v_direction);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3190, "setSelectionRange", _p$8);
      const _p$9 = () => {
        const _p$10 = "";
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3190, "value", _p$10);
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3190, "selectionStart", 1);
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3190, "selectionEnd", 4);
        const _p$11 = "backward";
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3190, "selectionDirection", _p$11);
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3190, "scrollTop", 12);
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3190, "scrollLeft", 7);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_p$9, arguments$$);
      return instance_3190;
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
      const instance_4344 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "create", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "prototype")]);
      const _p$19 = () => _M0FP36vectie14moondesk_2dweb6bridge7missing;
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_4344, "observe", _p$19);
      return instance_4344;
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
    const _p$27 = "../../docs/samples/json-values/orders.json";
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
    const _p$29 = (arg_0, arg_1) => {
      const v_path = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => {
        const _p$30 = "orders.json";
        return _p$30;
      });
      const v_text = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => v_fixture);
      const v_surface = _M0FP36vectie14moondesk_2dweb6bridge9construct(v__element.val, []);
      const _p$30 = "source-editor";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_surface, "className", _p$30);
      const _p$31 = "source-editor";
      const _tmp$30 = { _0: "testid", _1: _p$31 };
      const _tmp$31 = { _0: "sourcePath", _1: v_path };
      const _p$32 = "book";
      const _tmp$32 = { _0: "workspaceId", _1: _p$32 };
      const _p$33 = "false";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_surface, "dataset", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$30, _tmp$31, _tmp$32, { _0: "sourceDirty", _1: _p$33 }], 4)));
      const _p$34 = (v_tag, v_id) => {
        const v_item = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_element, [v_tag]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "dataset"), "testid", v_id);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_surface, "append", [v_item]);
        return v_item;
      };
      const v_node = _p$34;
      const _p$35 = "textarea";
      const _p$36 = "source-editor-input";
      const v_editor = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_node, [_p$35, _p$36]);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_editor, "value", v_text);
      const _p$37 = "pre";
      const _p$38 = "source-highlight";
      const v_highlight = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_node, [_p$37, _p$38]);
      const _tmp$33 = v__element.val;
      const _p$39 = "code";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_highlight, "append", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$33, [_p$39])]);
      const _p$40 = "div";
      const _p$41 = "source-completions";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_node, [_p$40, _p$41]);
      const _p$42 = "div";
      const _p$43 = "source-local-diagnostics";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_node, [_p$42, _p$43]);
      const _p$44 = "div";
      const _p$45 = "source-semantic-results";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_node, [_p$44, _p$45]);
      const _p$46 = "span";
      const _p$47 = "source-language";
      const v_language = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_node, [_p$46, _p$47]);
      const _p$48 = "JSON";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_language, "textContent", _p$48);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "body"), "append", [v_surface]);
      v_active_surface.val = v_surface;
      v_active_surface.val;
      return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "surface", _1: v_surface }, { _0: "editor", _1: v_editor }, { _0: "language", _1: v_language }], 3));
    };
    const v_open = _p$29;
    const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_open, []);
      let group_5995;
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        group_5995 = _ok._0;
      } else {
        return _bind$12;
      }
      const v_surface = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge3get(group_5995, "surface"));
      const v_editor = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge3get(group_5995, "editor"));
      const v_language = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge3get(group_5995, "language"));
      const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "installSourceEditorRuntime"), []);
      if (_bind$13.$tag === 1) {
        const _ok = _bind$13;
        _ok._0;
      } else {
        return _bind$13;
      }
      const _p$30 = (v_action) => {
        const _tmp$30 = v_active_surface.val;
        const _p$31 = `[data-action=\"source-json-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_action)}\"]`;
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$30, "querySelector", [_p$31]);
      };
      const v_control = _p$30;
      const _p$31 = (v_name) => {
        const _tmp$30 = v_active_surface.val;
        const _p$32 = `[data-json-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_name)}]`;
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$30, "querySelector", [_p$32]);
      };
      const v_field = _p$31;
      const _p$32 = (v_pointer) => {
        const _p$33 = "pointer";
        _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field, [_p$33]), "value", v_pointer);
        const _p$34 = "go";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control, [_p$34]), "click", []);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      const v_inspect = _p$32;
      const _p$33 = (v_value) => {
        const _p$34 = "replacement";
        _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field, [_p$34]), "value", v_value);
        const _tmp$30 = v_emit.val;
        const _p$35 = "input";
        const _p$36 = "replacement";
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$30, [_p$35, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field, [_p$36])]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      const v_input = _p$33;
      const _p$34 = (v_value) => {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_input, [v_value]);
        const _p$35 = "replace-review";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control, [_p$35]), "click", []);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      const v_preview = _p$34;
      const _p$35 = (arg_0, arg_1) => {
        const v_path = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => {
          const _p$36 = "orders.json";
          return _p$36;
        });
        const v_text = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => v_fixture);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_surface.val, "remove", []);
        const destructured_6606 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_open, [v_path, v_text]);
        v_surface.val = _M0FP36vectie14moondesk_2dweb6bridge3get(destructured_6606, "surface");
        v_surface.val;
        v_editor.val = _M0FP36vectie14moondesk_2dweb6bridge3get(destructured_6606, "editor");
        v_editor.val;
        v_language.val = _M0FP36vectie14moondesk_2dweb6bridge3get(destructured_6606, "language");
        v_language.val;
        const _tmp$30 = v_emit.val;
        const _p$36 = "scroll";
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$30, [_p$36, v_editor.val]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      const v_reopen = _p$35;
      const _p$36 = "copy journey keeps original subtree, previews destination and emits one ordinary draft input";
      const _p$37 = () => {
        const _p$38 = "{\"source\":{\"id\":9007199254740993,\"n\":-0,\"s\":\"\\u0061\"},\"dest\":[]}";
        const v_raw = _p$38;
        const _p$39 = "copy.json";
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen, [_p$39, v_raw]);
        const _p$40 = "/source";
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_inspect, [_p$40]);
        const _p$41 = "copy-open";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control, [_p$41]), "click", []);
        const _p$42 = "copy-destination";
        const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field, [_p$42]);
        const _p$43 = "/dest";
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$30, "value", _p$43);
        const _tmp$31 = v_emit.val;
        const _p$44 = "input";
        const _p$45 = "copy-destination";
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$31, [_p$44, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field, [_p$45])]);
        const _p$46 = "copy-review";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control, [_p$46]), "click", []);
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "value"), v_raw]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_surface.val, "dataset"), "sourceRuntimeDirty"), _M0FP36vectie14moondesk_2dweb6bridge7missing]);
        const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$47 = "copy-source";
        const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field, [_p$47]), "textContent");
        const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$48 = "9007199254740993";
        const _p$49 = "";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$32, "match", [_tmp$33, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$34, [_p$48, _p$49])]);
        const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$50 = "copy-before";
        const _tmp$36 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field, [_p$50]), "textContent");
        const _p$51 = "Destination before:\n[]";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$35, "equal", [_tmp$36, _p$51]);
        const v_count = _M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs, "length");
        const _p$52 = "copy-apply";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control, [_p$52]), "click", []);
        const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$38 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "value");
        const _p$53 = "{\"source\":{\"id\":9007199254740993,\"n\":-0,\"s\":\"\\u0061\"},\"dest\":[{\"id\":9007199254740993,\"n\":-0,\"s\":\"\\u0061\"}]}";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$37, "equal", [_tmp$38, _p$53]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs, "length"), _M0FP36vectie14moondesk_2dweb6bridge3add(v_count, 1)]);
        const _tmp$39 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$40 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_surface.val, "dataset"), "sourceRuntimeDirty");
        const _p$54 = "true";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$39, "equal", [_tmp$40, _p$54]);
        const _tmp$41 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$55 = "pointer";
        const _tmp$42 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field, [_p$55]), "value");
        const _p$56 = "/dest/0";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$41, "equal", [_tmp$42, _p$56]);
        const _tmp$43 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$57 = "copy-section";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$43, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field, [_p$57]), "hidden"), true]);
        const _tmp$44 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$58 = "status";
        const _tmp$45 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field, [_p$58]), "textContent");
        const _tmp$46 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$59 = "unsaved draft";
        const _p$60 = "";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$44, "match", [_tmp$45, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$46, [_p$59, _p$60])]);
        const _p$61 = "copy-apply";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control, [_p$61]), "click", []);
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source_inputs, "length"), _M0FP36vectie14moondesk_2dweb6bridge3add(v_count, 1)]);
        const _p$62 = "/source";
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_inspect, [_p$62]);
        const _p$63 = "replace-open";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control, [_p$63]), "click", []);
        const _tmp$47 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$64 = "replacement";
        const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field, [_p$64]), "value");
        const _tmp$49 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$65 = "9007199254740993";
        const _p$66 = "";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$47, "match", [_tmp$48, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$49, [_p$65, _p$66])]);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reopen, []);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_source_inputs, "length", 0);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_t, "test", [_p$36, _p$37]);
      let _tmp$30;
      if (_bind$14.$tag === 1) {
        const _ok = _bind$14;
        _tmp$30 = _ok._0;
      } else {
        return _bind$14;
      }
      const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$30, (_cont_param) => {
        let _err;
        _L: {
          const _bind$16 = _M0FP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__21(_cont_param, bindings, v_t, v_downloads, v_emit, v_source_inputs, v_active_surface, v_fixture, v_surface, v_editor, v_language, v_control, v_field, v_inspect, v_input, v_preview, v_reopen, _cont$2, _err_cont$2));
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
            _cont$2(_payload);
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$31;
      if (_bind$15.$tag === 1) {
        const _ok = _bind$15;
        _tmp$31 = _ok._0;
      } else {
        return _bind$15;
      }
      const _tmp$32 = _tmp$31;
      if (_tmp$32.$tag === 1) {
        const _Some = _tmp$32;
        const _payload = _Some._0;
        return _M0FP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2479State__21(_payload, bindings, v_t, v_downloads, v_emit, v_source_inputs, v_active_surface, v_fixture, v_surface, v_editor, v_language, v_control, v_field, v_inspect, v_input, v_preview, v_reopen, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$12 = _M0FP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs10initializeN16_2aasync__driverS897(new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2438State__0(_cont_param, v_original, v_original_create, v_original_revoke));
        let _tmp$30;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$30 = _ok._0;
        } else {
          const _err$2 = _bind$12;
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
      return _M0FP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs10initializeN16_2aasync__driverS897(new _M0DTP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs83_24vectie_2fmoondesk_2dweb_2fsource__json__replacement__dom__test__mjs_2einitializeL5StateS2438State__0(_payload, v_original, v_original_create, v_original_revoke));
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$2, _p$3]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moondesk_2dweb41source__json__replacement__dom__test__mjs10initialize({meta: import.meta, "test": deskImport0["default"], "assert": deskImport1["default"], "readFileSync": deskImport2["readFileSync"], "installSourceEditorRuntime": deskImport3["installSourceEditorRuntime"]});
