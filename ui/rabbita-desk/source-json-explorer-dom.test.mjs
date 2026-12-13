// Generated from ui/desk-web/source_json_explorer_dom_test_mjs/module.mbt by scripts/build-web.mbtx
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
function _M0DTP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs80_24vectie_2fmoondesk_2dweb_2fsource__json__explorer__dom__test__mjs_2einitializeL5StateS1488State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs80_24vectie_2fmoondesk_2dweb_2fsource__json__explorer__dom__test__mjs_2einitializeL5StateS1488State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs80_24vectie_2fmoondesk_2dweb_2fsource__json__explorer__dom__test__mjs_2einitializeL5StateS1488State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
_M0DTP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs80_24vectie_2fmoondesk_2dweb_2fsource__json__explorer__dom__test__mjs_2einitializeL5StateS1488State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs80_24vectie_2fmoondesk_2dweb_2fsource__json__explorer__dom__test__mjs_2einitializeL5StateS1488State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
_M0DTP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs80_24vectie_2fmoondesk_2dweb_2fsource__json__explorer__dom__test__mjs_2einitializeL5StateS1488State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs80_24vectie_2fmoondesk_2dweb_2fsource__json__explorer__dom__test__mjs_2einitializeL5StateS1488State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
_M0DTP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs80_24vectie_2fmoondesk_2dweb_2fsource__json__explorer__dom__test__mjs_2einitializeL5StateS1488State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs80_24vectie_2fmoondesk_2dweb_2fsource__json__explorer__dom__test__mjs_2einitializeL5StateS1488State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
_M0DTP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs80_24vectie_2fmoondesk_2dweb_2fsource__json__explorer__dom__test__mjs_2einitializeL5StateS1488State__4.prototype.$tag = 4;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs80_24vectie_2fmoondesk_2dweb_2fsource__json__explorer__dom__test__mjs_2einitializeL5StateS1448State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs80_24vectie_2fmoondesk_2dweb_2fsource__json__explorer__dom__test__mjs_2einitializeL5StateS1448State__0.prototype.$tag = 0;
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
var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS419 = 1;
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
function _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS780(_state) {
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
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS780(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_cont_param));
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
    return _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS780(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS799(_state) {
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
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS799(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_cont_param));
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
    return _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS799(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_err));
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
function _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(callback, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge6invoke(callback, args));
}
function _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS837(_state) {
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
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS837(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(_cont_param));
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
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS837(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(_cont_param));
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
      return _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS837(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(_payload));
    }
  }
  return _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS837(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(_err));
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
function _M0FP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs10initializeN16_2aasync__driverS878(_state) {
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
function _M0FP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs10initializeN16_2aasync__driverS879(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._14;
        const v_inspect = _State_0._13;
        const v_status = _State_0._12;
        const v_field = _State_0._11;
        const v_control = _State_0._10;
        const v_language = _State_0._9;
        const v_editor = _State_0._8;
        const v_surface = _State_0._7;
        const v_open = _State_0._6;
        const v_revoked = _State_0._5;
        const v_timers = _State_0._4;
        const v_emit = _State_0._3;
        const v_downloads = _State_0._2;
        const bindings = _State_0._1;
        const _cont_param = _State_0._0;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "length"), 4502]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_surface.val, "dataset");
        const _p$2 = "other.json";
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "sourcePath", _p$2);
        const _tmp$4 = v_editor.val;
        const _p$3 = "{\"safe\":true}";
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$4, "value", _p$3);
        const _tmp$5 = v_emit.val;
        const _p$4 = "scroll";
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$5, [_p$4, v_editor.val]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$5 = "pointer";
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_field, [_p$5]);
        let _tmp$7;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$7 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$7, "value");
        const _p$6 = "";
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "equal", [_tmp$8, _p$6]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _p$7 = "/safe";
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_inspect, [_p$7]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_surface.val, "dataset");
        const _p$8 = "another-book";
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$9, "workspaceId", _p$8);
        const _tmp$10 = v_emit.val;
        const _p$9 = "scroll";
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$10, [_p$9, v_editor.val]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$10 = "pointer";
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_field, [_p$10]);
        let _tmp$12;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$12 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$12, "value");
        const _p$11 = "";
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$11, "equal", [_tmp$13, _p$11]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$14 = v_language.val;
        const _p$12 = "Plain text";
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$14, "textContent", _p$12);
        const _tmp$15 = v_emit.val;
        const _p$13 = "scroll";
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$15, [_p$13, v_editor.val]);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$14 = "explorer";
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_field, [_p$14]);
        let _tmp$17;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$17 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$16, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$17, "hidden"), true]);
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$18 = v_language.val;
        const _p$15 = "JSON";
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$18, "textContent", _p$15);
        const _tmp$19 = v_emit.val;
        const _p$16 = "scroll";
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$19, [_p$16, v_editor.val]);
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$17 = "explorer";
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_field, [_p$17]);
        let _tmp$21;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$21 = _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$20, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$21, "hidden"), false]);
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _ok._0;
        } else {
          return _bind$16;
        }
        const _p$18 = "/safe";
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_inspect, [_p$18]);
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _ok._0;
        } else {
          return _bind$17;
        }
        const _p$19 = "download";
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control, [_p$19]);
        let v_closed_download;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          v_closed_download = _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_surface.val, "remove", []);
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        const _p$20 = "other.json";
        const _p$21 = "{\"new\":false}";
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_open, [_p$20, _p$21]);
        let destructured_11068;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          destructured_11068 = _ok._0;
        } else {
          return _bind$20;
        }
        v_surface.val = _M0FP36vectie14moondesk_2dweb6bridge3get(destructured_11068, "surface");
        v_surface.val;
        v_editor.val = _M0FP36vectie14moondesk_2dweb6bridge3get(destructured_11068, "editor");
        v_editor.val;
        v_language.val = _M0FP36vectie14moondesk_2dweb6bridge3get(destructured_11068, "language");
        v_language.val;
        const _tmp$22 = v_emit.val;
        const _p$22 = "scroll";
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$22, [_p$22, v_editor.val]);
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _ok._0;
        } else {
          return _bind$21;
        }
        const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$23 = "pointer";
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_field, [_p$23]);
        let _tmp$24;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$24 = _ok._0;
        } else {
          return _bind$22;
        }
        const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$24, "value");
        const _p$24 = "";
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$23, "equal", [_tmp$25, _p$24]);
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _ok._0;
        } else {
          return _bind$23;
        }
        const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$25 = "preview";
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_field, [_p$25]);
        let _tmp$27;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$27 = _ok._0;
        } else {
          return _bind$24;
        }
        const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$27, "textContent");
        const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$26 = "new";
        const _p$27 = "";
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$26, "match", [_tmp$28, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$29, [_p$26, _p$27])]);
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _ok._0;
        } else {
          return _bind$25;
        }
        const v_closed_count = _M0FP36vectie14moondesk_2dweb6bridge3get(v_downloads.val, "length");
        const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_closed_download, "click", []);
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _ok._0;
        } else {
          return _bind$26;
        }
        const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_downloads.val, "length"), v_closed_count]);
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _ok._0;
        } else {
          return _bind$27;
        }
        const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge6global("URL");
        const _p$28 = () => {
          const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$29 = "download unavailable";
          return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$31, [_p$29]));
        };
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$30, "createObjectURL", _p$28);
        const _p$29 = "download";
        const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control, [_p$29]);
        let _tmp$31;
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _tmp$31 = _ok._0;
        } else {
          return _bind$28;
        }
        const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$31, "click", []);
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _ok._0;
        } else {
          return _bind$29;
        }
        const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_status, []);
        let _tmp$33;
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _tmp$33 = _ok._0;
        } else {
          return _bind$30;
        }
        const _tmp$34 = _tmp$33;
        const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$30 = "Could not download JSON value: download unavailable";
        const _p$31 = "";
        const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$32, "match", [_tmp$34, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$35, [_p$30, _p$31])]);
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _ok._0;
        } else {
          return _bind$31;
        }
        const _tmp$36 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "value");
        const _p$32 = "{\"new\":false}";
        const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$36, "equal", [_tmp$37, _p$32]);
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _ok._0;
        } else {
          return _bind$32;
        }
        const _bind$33 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_timers);
        const _bind$34 = _bind$33.len;
        const _bind$35 = _bind$33.buf;
        let _tmp$38 = 0;
        while (true) {
          const _ = _tmp$38;
          if (_ < _bind$34) {
            const item_11672 = _bind$35[_];
            const _bind$36 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(item_11672, []);
            if (_bind$36.$tag === 1) {
              const _ok = _bind$36;
              _ok._0;
            } else {
              return _bind$36;
            }
            _tmp$38 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind$36 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_revoked, "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_downloads.val, "length")]);
        if (_bind$36.$tag === 1) {
          const _ok = _bind$36;
          _ok._0;
        } else {
          return _bind$36;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _State_1 = _state$2;
        const _arg$2 = _State_1._17;
        const _err_cont = _State_1._16;
        const _cont = _State_1._15;
        const v_child = _State_1._14;
        const v_inspect$2 = _State_1._13;
        const v_status$2 = _State_1._12;
        const v_field$2 = _State_1._11;
        const v_control$2 = _State_1._10;
        const v_language$2 = _State_1._9;
        const v_editor$2 = _State_1._8;
        const v_surface$2 = _State_1._7;
        const v_open$2 = _State_1._6;
        const v_revoked$2 = _State_1._5;
        const v_timers$2 = _State_1._4;
        const v_emit$2 = _State_1._3;
        const v_downloads$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        const _cont_param$2 = _State_1._0;
        const _p$33 = "900719925474099312345";
        const _bind$37 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$2, "equal", [_cont_param$2, _p$33]);
        if (_bind$37.$tag === 1) {
          const _ok = _bind$37;
          _ok._0;
        } else {
          return _bind$37;
        }
        const _tmp$39 = v_editor$2.val;
        const _p$34 = "{\"orders\":";
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$39, "value", _p$34);
        const _tmp$40 = v_emit$2.val;
        const _p$35 = "input";
        const _bind$38 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$40, [_p$35, v_editor$2.val]);
        if (_bind$38.$tag === 1) {
          const _ok = _bind$38;
          _ok._0;
        } else {
          return _bind$38;
        }
        const _tmp$41 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _p$36 = "select";
        const _bind$39 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control$2, [_p$36]);
        let _tmp$42;
        if (_bind$39.$tag === 1) {
          const _ok = _bind$39;
          _tmp$42 = _ok._0;
        } else {
          return _bind$39;
        }
        const _bind$40 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$41, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$42, "disabled"), true]);
        if (_bind$40.$tag === 1) {
          const _ok = _bind$40;
          _ok._0;
        } else {
          return _bind$40;
        }
        const _tmp$43 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _p$37 = "download";
        const _bind$41 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control$2, [_p$37]);
        let _tmp$44;
        if (_bind$41.$tag === 1) {
          const _ok = _bind$41;
          _tmp$44 = _ok._0;
        } else {
          return _bind$41;
        }
        const _bind$42 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$43, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$44, "disabled"), true]);
        if (_bind$42.$tag === 1) {
          const _ok = _bind$42;
          _ok._0;
        } else {
          return _bind$42;
        }
        const _tmp$45 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _p$38 = "preview";
        const _bind$43 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_field$2, [_p$38]);
        let _tmp$46;
        if (_bind$43.$tag === 1) {
          const _ok = _bind$43;
          _tmp$46 = _ok._0;
        } else {
          return _bind$43;
        }
        const _tmp$47 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$46, "textContent");
        const _p$39 = "";
        const _bind$44 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$45, "equal", [_tmp$47, _p$39]);
        if (_bind$44.$tag === 1) {
          const _ok = _bind$44;
          _ok._0;
        } else {
          return _bind$44;
        }
        const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$45 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_status$2, []);
        let _tmp$49;
        if (_bind$45.$tag === 1) {
          const _ok = _bind$45;
          _tmp$49 = _ok._0;
        } else {
          return _bind$45;
        }
        const _tmp$50 = _tmp$49;
        const _tmp$51 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$40 = "offset";
        const _p$41 = "";
        const _bind$46 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$48, "match", [_tmp$50, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$51, [_p$40, _p$41])]);
        if (_bind$46.$tag === 1) {
          const _ok = _bind$46;
          _ok._0;
        } else {
          return _bind$46;
        }
        const _tmp$52 = v_editor$2.val;
        const _p$42 = "{\"other\":true}";
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$52, "value", _p$42);
        const _tmp$53 = v_emit$2.val;
        const _p$43 = "input";
        const _bind$47 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$53, [_p$43, v_editor$2.val]);
        if (_bind$47.$tag === 1) {
          const _ok = _bind$47;
          _ok._0;
        } else {
          return _bind$47;
        }
        const _tmp$54 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$48 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_status$2, []);
        let _tmp$55;
        if (_bind$48.$tag === 1) {
          const _ok = _bind$48;
          _tmp$55 = _ok._0;
        } else {
          return _bind$48;
        }
        const _tmp$56 = _tmp$55;
        const _tmp$57 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$44 = "does not exist";
        const _p$45 = "";
        const _bind$49 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$54, "match", [_tmp$56, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$57, [_p$44, _p$45])]);
        if (_bind$49.$tag === 1) {
          const _ok = _bind$49;
          _ok._0;
        } else {
          return _bind$49;
        }
        const _p$46 = "root";
        const _bind$50 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control$2, [_p$46]);
        let _tmp$58;
        if (_bind$50.$tag === 1) {
          const _ok = _bind$50;
          _tmp$58 = _ok._0;
        } else {
          return _bind$50;
        }
        const _bind$51 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$58, "click", []);
        if (_bind$51.$tag === 1) {
          const _ok = _bind$51;
          _ok._0;
        } else {
          return _bind$51;
        }
        const _tmp$59 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$52 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_status$2, []);
        let _tmp$60;
        if (_bind$52.$tag === 1) {
          const _ok = _bind$52;
          _tmp$60 = _ok._0;
        } else {
          return _bind$52;
        }
        const _tmp$61 = _tmp$60;
        const _tmp$62 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$47 = "root";
        const _p$48 = "";
        const _bind$53 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$59, "match", [_tmp$61, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$62, [_p$47, _p$48])]);
        if (_bind$53.$tag === 1) {
          const _ok = _bind$53;
          _ok._0;
        } else {
          return _bind$53;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_editor$2.val, "disabled", true);
        const _tmp$63 = v_emit$2.val;
        const _p$49 = "scroll";
        const _bind$54 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$63, [_p$49, v_editor$2.val]);
        if (_bind$54.$tag === 1) {
          const _ok = _bind$54;
          _ok._0;
        } else {
          return _bind$54;
        }
        const _tmp$64 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _p$50 = "go";
        const _bind$55 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control$2, [_p$50]);
        let _tmp$65;
        if (_bind$55.$tag === 1) {
          const _ok = _bind$55;
          _tmp$65 = _ok._0;
        } else {
          return _bind$55;
        }
        const _bind$56 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$64, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$65, "disabled"), true]);
        if (_bind$56.$tag === 1) {
          const _ok = _bind$56;
          _ok._0;
        } else {
          return _bind$56;
        }
        const _tmp$66 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _p$51 = "download";
        const _bind$57 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control$2, [_p$51]);
        let _tmp$67;
        if (_bind$57.$tag === 1) {
          const _ok = _bind$57;
          _tmp$67 = _ok._0;
        } else {
          return _bind$57;
        }
        const _bind$58 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$66, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$67, "disabled"), true]);
        if (_bind$58.$tag === 1) {
          const _ok = _bind$58;
          _ok._0;
        } else {
          return _bind$58;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_editor$2.val, "disabled", false);
        const _tmp$68 = v_editor$2.val;
        const _tmp$69 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
        const _tmp$70 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
        const _tmp$71 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 125 }], 1));
        const _p$52 = (_v__, v_i) => v_i;
        const _bind$59 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$70, "from", [_tmp$71, _p$52]);
        let _tmp$72;
        if (_bind$59.$tag === 1) {
          const _ok = _bind$59;
          _tmp$72 = _ok._0;
        } else {
          return _bind$59;
        }
        const _bind$60 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$69, "stringify", [_tmp$72]);
        let _tmp$73;
        if (_bind$60.$tag === 1) {
          const _ok = _bind$60;
          _tmp$73 = _ok._0;
        } else {
          return _bind$60;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$68, "value", _tmp$73);
        const _tmp$74 = v_emit$2.val;
        const _p$53 = "input";
        const _bind$61 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$74, [_p$53, v_editor$2.val]);
        if (_bind$61.$tag === 1) {
          const _ok = _bind$61;
          _ok._0;
        } else {
          return _bind$61;
        }
        const _tmp$75 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _p$54 = "children";
        const _bind$62 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_field$2, [_p$54]);
        let _tmp$76;
        if (_bind$62.$tag === 1) {
          const _ok = _bind$62;
          _tmp$76 = _ok._0;
        } else {
          return _bind$62;
        }
        const _bind$63 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$75, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$76, "children"), "length"), 50]);
        if (_bind$63.$tag === 1) {
          const _ok = _bind$63;
          _ok._0;
        } else {
          return _bind$63;
        }
        const _tmp$77 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$64 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_status$2, []);
        let _tmp$78;
        if (_bind$64.$tag === 1) {
          const _ok = _bind$64;
          _tmp$78 = _ok._0;
        } else {
          return _bind$64;
        }
        const _tmp$79 = _tmp$78;
        const _tmp$80 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$55 = "1–50 of 125";
        const _p$56 = "";
        const _bind$65 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$77, "match", [_tmp$79, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$80, [_p$55, _p$56])]);
        if (_bind$65.$tag === 1) {
          const _ok = _bind$65;
          _ok._0;
        } else {
          return _bind$65;
        }
        const _p$57 = "/0";
        const _bind$66 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_child, [_p$57]);
        let v_old_child;
        if (_bind$66.$tag === 1) {
          const _ok = _bind$66;
          v_old_child = _ok._0;
        } else {
          return _bind$66;
        }
        const _p$58 = "next";
        const _bind$67 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control$2, [_p$58]);
        let _tmp$81;
        if (_bind$67.$tag === 1) {
          const _ok = _bind$67;
          _tmp$81 = _ok._0;
        } else {
          return _bind$67;
        }
        const _bind$68 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$81, "click", []);
        if (_bind$68.$tag === 1) {
          const _ok = _bind$68;
          _ok._0;
        } else {
          return _bind$68;
        }
        const _tmp$82 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$69 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_status$2, []);
        let _tmp$83;
        if (_bind$69.$tag === 1) {
          const _ok = _bind$69;
          _tmp$83 = _ok._0;
        } else {
          return _bind$69;
        }
        const _tmp$84 = _tmp$83;
        const _tmp$85 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$59 = "51–100 of 125";
        const _p$60 = "";
        const _bind$70 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$82, "match", [_tmp$84, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$85, [_p$59, _p$60])]);
        if (_bind$70.$tag === 1) {
          const _ok = _bind$70;
          _ok._0;
        } else {
          return _bind$70;
        }
        const _bind$71 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_old_child, "click", []);
        if (_bind$71.$tag === 1) {
          const _ok = _bind$71;
          _ok._0;
        } else {
          return _bind$71;
        }
        const _tmp$86 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _p$61 = "pointer";
        const _bind$72 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_field$2, [_p$61]);
        let _tmp$87;
        if (_bind$72.$tag === 1) {
          const _ok = _bind$72;
          _tmp$87 = _ok._0;
        } else {
          return _bind$72;
        }
        const _tmp$88 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$87, "value");
        const _p$62 = "";
        const _bind$73 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$86, "equal", [_tmp$88, _p$62]);
        if (_bind$73.$tag === 1) {
          const _ok = _bind$73;
          _ok._0;
        } else {
          return _bind$73;
        }
        const _p$63 = "next";
        const _bind$74 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control$2, [_p$63]);
        let _tmp$89;
        if (_bind$74.$tag === 1) {
          const _ok = _bind$74;
          _tmp$89 = _ok._0;
        } else {
          return _bind$74;
        }
        const _bind$75 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$89, "click", []);
        if (_bind$75.$tag === 1) {
          const _ok = _bind$75;
          _ok._0;
        } else {
          return _bind$75;
        }
        const _tmp$90 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _p$64 = "children";
        const _bind$76 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_field$2, [_p$64]);
        let _tmp$91;
        if (_bind$76.$tag === 1) {
          const _ok = _bind$76;
          _tmp$91 = _ok._0;
        } else {
          return _bind$76;
        }
        const _bind$77 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$90, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$91, "children"), "length"), 25]);
        if (_bind$77.$tag === 1) {
          const _ok = _bind$77;
          _ok._0;
        } else {
          return _bind$77;
        }
        const _tmp$92 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$78 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_status$2, []);
        let _tmp$93;
        if (_bind$78.$tag === 1) {
          const _ok = _bind$78;
          _tmp$93 = _ok._0;
        } else {
          return _bind$78;
        }
        const _tmp$94 = _tmp$93;
        const _tmp$95 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$65 = "101–125 of 125";
        const _p$66 = "";
        const _bind$79 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$92, "match", [_tmp$94, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$95, [_p$65, _p$66])]);
        if (_bind$79.$tag === 1) {
          const _ok = _bind$79;
          _ok._0;
        } else {
          return _bind$79;
        }
        const _p$67 = "/124";
        const _bind$80 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_child, [_p$67]);
        let _tmp$96;
        if (_bind$80.$tag === 1) {
          const _ok = _bind$80;
          _tmp$96 = _ok._0;
        } else {
          return _bind$80;
        }
        const _bind$81 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$96, "click", []);
        if (_bind$81.$tag === 1) {
          const _ok = _bind$81;
          _ok._0;
        } else {
          return _bind$81;
        }
        const _tmp$97 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _p$68 = "preview";
        const _bind$82 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_field$2, [_p$68]);
        let _tmp$98;
        if (_bind$82.$tag === 1) {
          const _ok = _bind$82;
          _tmp$98 = _ok._0;
        } else {
          return _bind$82;
        }
        const _tmp$99 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$98, "textContent");
        const _p$69 = "124";
        const _bind$83 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$97, "equal", [_tmp$99, _p$69]);
        if (_bind$83.$tag === 1) {
          const _ok = _bind$83;
          _ok._0;
        } else {
          return _bind$83;
        }
        const _p$70 = "parent";
        const _bind$84 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control$2, [_p$70]);
        let _tmp$100;
        if (_bind$84.$tag === 1) {
          const _ok = _bind$84;
          _tmp$100 = _ok._0;
        } else {
          return _bind$84;
        }
        const _bind$85 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$100, "click", []);
        if (_bind$85.$tag === 1) {
          const _ok = _bind$85;
          _ok._0;
        } else {
          return _bind$85;
        }
        const _p$71 = "next";
        const _bind$86 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control$2, [_p$71]);
        let _tmp$101;
        if (_bind$86.$tag === 1) {
          const _ok = _bind$86;
          _tmp$101 = _ok._0;
        } else {
          return _bind$86;
        }
        const _bind$87 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$101, "click", []);
        if (_bind$87.$tag === 1) {
          const _ok = _bind$87;
          _ok._0;
        } else {
          return _bind$87;
        }
        const _p$72 = "previous";
        const _bind$88 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control$2, [_p$72]);
        let _tmp$102;
        if (_bind$88.$tag === 1) {
          const _ok = _bind$88;
          _tmp$102 = _ok._0;
        } else {
          return _bind$88;
        }
        const _bind$89 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$102, "click", []);
        if (_bind$89.$tag === 1) {
          const _ok = _bind$89;
          _ok._0;
        } else {
          return _bind$89;
        }
        const _tmp$103 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$90 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_status$2, []);
        let _tmp$104;
        if (_bind$90.$tag === 1) {
          const _ok = _bind$90;
          _tmp$104 = _ok._0;
        } else {
          return _bind$90;
        }
        const _tmp$105 = _tmp$104;
        const _tmp$106 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$73 = "1–50 of 125";
        const _p$74 = "";
        const _bind$91 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$103, "match", [_tmp$105, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$106, [_p$73, _p$74])]);
        if (_bind$91.$tag === 1) {
          const _ok = _bind$91;
          _ok._0;
        } else {
          return _bind$91;
        }
        const _tmp$107 = v_editor$2.val;
        const _tmp$108 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
        const _p$75 = "x";
        const _bind$92 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_p$75, "repeat", [4500]);
        let _tmp$109;
        if (_bind$92.$tag === 1) {
          const _ok = _bind$92;
          _tmp$109 = _ok._0;
        } else {
          return _bind$92;
        }
        const _bind$93 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$108, "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "long", _1: _tmp$109 }], 1))]);
        let _tmp$110;
        if (_bind$93.$tag === 1) {
          const _ok = _bind$93;
          _tmp$110 = _ok._0;
        } else {
          return _bind$93;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$107, "value", _tmp$110);
        const _tmp$111 = v_emit$2.val;
        const _p$76 = "input";
        const _bind$94 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$111, [_p$76, v_editor$2.val]);
        if (_bind$94.$tag === 1) {
          const _ok = _bind$94;
          _ok._0;
        } else {
          return _bind$94;
        }
        const _p$77 = "/long";
        const _bind$95 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_inspect$2, [_p$77]);
        if (_bind$95.$tag === 1) {
          const _ok = _bind$95;
          _ok._0;
        } else {
          return _bind$95;
        }
        const _tmp$112 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _p$78 = "preview";
        const _bind$96 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_field$2, [_p$78]);
        let _tmp$113;
        if (_bind$96.$tag === 1) {
          const _ok = _bind$96;
          _tmp$113 = _ok._0;
        } else {
          return _bind$96;
        }
        const _bind$97 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$112, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$113, "textContent"), "length"), 4000]);
        if (_bind$97.$tag === 1) {
          const _ok = _bind$97;
          _ok._0;
        } else {
          return _bind$97;
        }
        const _tmp$114 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$98 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_status$2, []);
        let _tmp$115;
        if (_bind$98.$tag === 1) {
          const _ok = _bind$98;
          _tmp$115 = _ok._0;
        } else {
          return _bind$98;
        }
        const _tmp$116 = _tmp$115;
        const _tmp$117 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$79 = "preview shortened";
        const _p$80 = "";
        const _bind$99 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$114, "match", [_tmp$116, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$117, [_p$79, _p$80])]);
        if (_bind$99.$tag === 1) {
          const _ok = _bind$99;
          _ok._0;
        } else {
          return _bind$99;
        }
        const _p$81 = "download";
        const _bind$100 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control$2, [_p$81]);
        let _tmp$118;
        if (_bind$100.$tag === 1) {
          const _ok = _bind$100;
          _tmp$118 = _ok._0;
        } else {
          return _bind$100;
        }
        const _bind$101 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$118, "click", []);
        if (_bind$101.$tag === 1) {
          const _ok = _bind$101;
          _ok._0;
        } else {
          return _bind$101;
        }
        const _arg$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _tmp$119 = v_downloads$2.val;
        const _p$82 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
        const _bind$102 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$119, "at", [_p$82]);
        let _tmp$120;
        if (_bind$102.$tag === 1) {
          const _ok = _bind$102;
          _tmp$120 = _ok._0;
        } else {
          return _bind$102;
        }
        const _bind$103 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$120, "blob"), "text", []);
        let _tmp$121;
        if (_bind$103.$tag === 1) {
          const _ok = _bind$103;
          _tmp$121 = _ok._0;
        } else {
          return _bind$103;
        }
        const _bind$104 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$121, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$105 = _M0FP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs10initializeN16_2aasync__driverS879(new _M0DTP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs80_24vectie_2fmoondesk_2dweb_2fsource__json__explorer__dom__test__mjs_2einitializeL5StateS1488State__0(_cont_param$3, bindings$2, v_downloads$2, v_emit$2, v_timers$2, v_revoked$2, v_open$2, v_surface$2, v_editor$2, v_language$2, v_control$2, v_field$2, v_status$2, v_inspect$2, _arg$3));
            let _bind$106;
            if (_bind$105.$tag === 1) {
              const _ok = _bind$105;
              _bind$106 = _ok._0;
            } else {
              const _err$2 = _bind$105;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$106 === undefined) {
              return;
            } else {
              const _Some = _bind$106;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$122;
        if (_bind$104.$tag === 1) {
          const _ok = _bind$104;
          _tmp$122 = _ok._0;
        } else {
          return _bind$104;
        }
        const _tmp$123 = _tmp$122;
        if (_tmp$123.$tag === 1) {
          const _Some = _tmp$123;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs80_24vectie_2fmoondesk_2dweb_2fsource__json__explorer__dom__test__mjs_2einitializeL5StateS1488State__0(_payload, bindings$2, v_downloads$2, v_emit$2, v_timers$2, v_revoked$2, v_open$2, v_surface$2, v_editor$2, v_language$2, v_control$2, v_field$2, v_status$2, v_inspect$2, _arg$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _arg$4 = _State_2._18;
        const _err_cont$2 = _State_2._17;
        const _cont$2 = _State_2._16;
        const v_child$2 = _State_2._15;
        const v_inspect$3 = _State_2._14;
        const v_status$3 = _State_2._13;
        const v_field$3 = _State_2._12;
        const v_control$3 = _State_2._11;
        const v_language$3 = _State_2._10;
        const v_editor$3 = _State_2._9;
        const v_surface$3 = _State_2._8;
        const v_open$3 = _State_2._7;
        const v_fixture = _State_2._6;
        const v_revoked$3 = _State_2._5;
        const v_timers$3 = _State_2._4;
        const v_emit$3 = _State_2._3;
        const v_downloads$3 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _cont_param$3 = _State_2._0;
        const _p$83 = "900719925474099399999";
        const _bind$105 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$4, "equal", [_cont_param$3, _p$83]);
        if (_bind$105.$tag === 1) {
          const _ok = _bind$105;
          _ok._0;
        } else {
          return _bind$105;
        }
        const _tmp$124 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _tmp$125 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_surface$3.val, "dataset"), "sourceRuntimeDirty");
        const _p$84 = "true";
        const _bind$106 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$124, "equal", [_tmp$125, _p$84]);
        if (_bind$106.$tag === 1) {
          const _ok = _bind$106;
          _ok._0;
        } else {
          return _bind$106;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_editor$3.val, "value", v_fixture);
        const v_count = _M0FP36vectie14moondesk_2dweb6bridge3get(v_downloads$3.val, "length");
        const _p$85 = "download";
        const _bind$107 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control$3, [_p$85]);
        let _tmp$126;
        if (_bind$107.$tag === 1) {
          const _ok = _bind$107;
          _tmp$126 = _ok._0;
        } else {
          return _bind$107;
        }
        const _bind$108 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$126, "click", []);
        if (_bind$108.$tag === 1) {
          const _ok = _bind$108;
          _ok._0;
        } else {
          return _bind$108;
        }
        const _bind$109 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_downloads$3.val, "length"), v_count]);
        if (_bind$109.$tag === 1) {
          const _ok = _bind$109;
          _ok._0;
        } else {
          return _bind$109;
        }
        const _tmp$127 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _bind$110 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_status$3, []);
        let _tmp$128;
        if (_bind$110.$tag === 1) {
          const _ok = _bind$110;
          _tmp$128 = _ok._0;
        } else {
          return _bind$110;
        }
        const _tmp$129 = _tmp$128;
        const _tmp$130 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$86 = "Draft changed";
        const _p$87 = "";
        const _bind$111 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$127, "match", [_tmp$129, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$130, [_p$86, _p$87])]);
        if (_bind$111.$tag === 1) {
          const _ok = _bind$111;
          _ok._0;
        } else {
          return _bind$111;
        }
        const _p$88 = "download";
        const _bind$112 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control$3, [_p$88]);
        let _tmp$131;
        if (_bind$112.$tag === 1) {
          const _ok = _bind$112;
          _tmp$131 = _ok._0;
        } else {
          return _bind$112;
        }
        const _bind$113 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$131, "click", []);
        if (_bind$113.$tag === 1) {
          const _ok = _bind$113;
          _ok._0;
        } else {
          return _bind$113;
        }
        const _arg$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _tmp$132 = v_downloads$3.val;
        const _p$89 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
        const _bind$114 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$132, "at", [_p$89]);
        let _tmp$133;
        if (_bind$114.$tag === 1) {
          const _ok = _bind$114;
          _tmp$133 = _ok._0;
        } else {
          return _bind$114;
        }
        const _bind$115 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$133, "blob"), "text", []);
        let _tmp$134;
        if (_bind$115.$tag === 1) {
          const _ok = _bind$115;
          _tmp$134 = _ok._0;
        } else {
          return _bind$115;
        }
        const _bind$116 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$134, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$117 = _M0FP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs10initializeN16_2aasync__driverS879(new _M0DTP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs80_24vectie_2fmoondesk_2dweb_2fsource__json__explorer__dom__test__mjs_2einitializeL5StateS1488State__1(_cont_param$4, bindings$3, v_downloads$3, v_emit$3, v_timers$3, v_revoked$3, v_open$3, v_surface$3, v_editor$3, v_language$3, v_control$3, v_field$3, v_status$3, v_inspect$3, v_child$2, _cont$2, _err_cont$2, _arg$5));
            let _bind$118;
            if (_bind$117.$tag === 1) {
              const _ok = _bind$117;
              _bind$118 = _ok._0;
            } else {
              const _err$2 = _bind$117;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$118 === undefined) {
              return;
            } else {
              const _Some = _bind$118;
              const _payload = _Some;
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$135;
        if (_bind$116.$tag === 1) {
          const _ok = _bind$116;
          _tmp$135 = _ok._0;
        } else {
          return _bind$116;
        }
        const _tmp$136 = _tmp$135;
        if (_tmp$136.$tag === 1) {
          const _Some = _tmp$136;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs80_24vectie_2fmoondesk_2dweb_2fsource__json__explorer__dom__test__mjs_2einitializeL5StateS1488State__1(_payload, bindings$3, v_downloads$3, v_emit$3, v_timers$3, v_revoked$3, v_open$3, v_surface$3, v_editor$3, v_language$3, v_control$3, v_field$3, v_status$3, v_inspect$3, v_child$2, _cont$2, _err_cont$2, _arg$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _arg$6 = _State_3._18;
        const _err_cont$3 = _State_3._17;
        const _cont$3 = _State_3._16;
        const v_child$3 = _State_3._15;
        const v_inspect$4 = _State_3._14;
        const v_status$4 = _State_3._13;
        const v_field$4 = _State_3._12;
        const v_control$4 = _State_3._11;
        const v_language$4 = _State_3._10;
        const v_editor$4 = _State_3._9;
        const v_surface$4 = _State_3._8;
        const v_open$4 = _State_3._7;
        const v_fixture$2 = _State_3._6;
        const v_revoked$4 = _State_3._5;
        const v_timers$4 = _State_3._4;
        const v_emit$4 = _State_3._3;
        const v_downloads$4 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _cont_param$4 = _State_3._0;
        const _p$90 = "{ \"id\": 900719925474099312345, \"amount\": -0.00E+09, \"details\": { \"paid\": false, \"note\": \"\\u4e2D\" } }";
        const _bind$117 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$6, "equal", [_cont_param$4, _p$90]);
        if (_bind$117.$tag === 1) {
          const _ok = _bind$117;
          _ok._0;
        } else {
          return _bind$117;
        }
        const _p$91 = "pointer";
        const _bind$118 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_field$4, [_p$91]);
        let _tmp$137;
        if (_bind$118.$tag === 1) {
          const _ok = _bind$118;
          _tmp$137 = _ok._0;
        } else {
          return _bind$118;
        }
        const _tmp$138 = _tmp$137;
        const _p$92 = "/a~1b/~0label";
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$138, "value", _p$92);
        const _tmp$139 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _tmp$140 = v_emit$4.val;
        const _p$93 = "keydown";
        const _p$94 = "pointer";
        const _bind$119 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_field$4, [_p$94]);
        let _tmp$141;
        if (_bind$119.$tag === 1) {
          const _ok = _bind$119;
          _tmp$141 = _ok._0;
        } else {
          return _bind$119;
        }
        const _tmp$142 = _tmp$141;
        const _p$95 = "Enter";
        const _bind$120 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$140, [_p$93, _tmp$142, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "key", _1: _p$95 }, { _0: "isComposing", _1: true }], 2))]);
        let _tmp$143;
        if (_bind$120.$tag === 1) {
          const _ok = _bind$120;
          _tmp$143 = _ok._0;
        } else {
          return _bind$120;
        }
        const _bind$121 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$139, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$143, "prevented"), _M0FP36vectie14moondesk_2dweb6bridge7missing]);
        if (_bind$121.$tag === 1) {
          const _ok = _bind$121;
          _ok._0;
        } else {
          return _bind$121;
        }
        const _tmp$144 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _tmp$145 = v_emit$4.val;
        const _p$96 = "keydown";
        const _p$97 = "pointer";
        const _bind$122 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_field$4, [_p$97]);
        let _tmp$146;
        if (_bind$122.$tag === 1) {
          const _ok = _bind$122;
          _tmp$146 = _ok._0;
        } else {
          return _bind$122;
        }
        const _tmp$147 = _tmp$146;
        const _p$98 = "Enter";
        const _bind$123 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$145, [_p$96, _tmp$147, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "key", _1: _p$98 }], 1))]);
        let _tmp$148;
        if (_bind$123.$tag === 1) {
          const _ok = _bind$123;
          _tmp$148 = _ok._0;
        } else {
          return _bind$123;
        }
        const _bind$124 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$144, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$148, "prevented"), true]);
        if (_bind$124.$tag === 1) {
          const _ok = _bind$124;
          _ok._0;
        } else {
          return _bind$124;
        }
        const _tmp$149 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _p$99 = "preview";
        const _bind$125 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_field$4, [_p$99]);
        let _tmp$150;
        if (_bind$125.$tag === 1) {
          const _ok = _bind$125;
          _tmp$150 = _ok._0;
        } else {
          return _bind$125;
        }
        const _tmp$151 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$150, "textContent");
        const _p$100 = "\"🚀\"";
        const _bind$126 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$149, "equal", [_tmp$151, _p$100]);
        if (_bind$126.$tag === 1) {
          const _ok = _bind$126;
          _ok._0;
        } else {
          return _bind$126;
        }
        const _p$101 = "/review";
        const _bind$127 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_inspect$4, [_p$101]);
        if (_bind$127.$tag === 1) {
          const _ok = _bind$127;
          _ok._0;
        } else {
          return _bind$127;
        }
        const _tmp$152 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _p$102 = "children";
        const _bind$128 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_field$4, [_p$102]);
        let _tmp$153;
        if (_bind$128.$tag === 1) {
          const _ok = _bind$128;
          _tmp$153 = _ok._0;
        } else {
          return _bind$128;
        }
        const _tmp$154 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$153, "children");
        const _p$103 = (v_item) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "disabled");
        const _bind$129 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$154, "every", [_p$103]);
        let _tmp$155;
        if (_bind$129.$tag === 1) {
          const _ok = _bind$129;
          _tmp$155 = _ok._0;
        } else {
          return _bind$129;
        }
        const _bind$130 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$152, "ok", [_tmp$155]);
        if (_bind$130.$tag === 1) {
          const _ok = _bind$130;
          _ok._0;
        } else {
          return _bind$130;
        }
        const _p$104 = "/review/tag";
        const _bind$131 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_inspect$4, [_p$104]);
        if (_bind$131.$tag === 1) {
          const _ok = _bind$131;
          _ok._0;
        } else {
          return _bind$131;
        }
        const _tmp$156 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _bind$132 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_status$4, []);
        let _tmp$157;
        if (_bind$132.$tag === 1) {
          const _ok = _bind$132;
          _tmp$157 = _ok._0;
        } else {
          return _bind$132;
        }
        const _tmp$158 = _tmp$157;
        const _tmp$159 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$105 = "ambiguous";
        const _p$106 = "";
        const _bind$133 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$156, "match", [_tmp$158, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$159, [_p$105, _p$106])]);
        if (_bind$133.$tag === 1) {
          const _ok = _bind$133;
          _ok._0;
        } else {
          return _bind$133;
        }
        const _tmp$160 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _p$107 = "download";
        const _bind$134 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control$4, [_p$107]);
        let _tmp$161;
        if (_bind$134.$tag === 1) {
          const _ok = _bind$134;
          _tmp$161 = _ok._0;
        } else {
          return _bind$134;
        }
        const _bind$135 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$160, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$161, "disabled"), true]);
        if (_bind$135.$tag === 1) {
          const _ok = _bind$135;
          _ok._0;
        } else {
          return _bind$135;
        }
        const _p$108 = "parent";
        const _bind$136 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control$4, [_p$108]);
        let _tmp$162;
        if (_bind$136.$tag === 1) {
          const _ok = _bind$136;
          _tmp$162 = _ok._0;
        } else {
          return _bind$136;
        }
        const _bind$137 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$162, "click", []);
        if (_bind$137.$tag === 1) {
          const _ok = _bind$137;
          _ok._0;
        } else {
          return _bind$137;
        }
        const _tmp$163 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _bind$138 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_status$4, []);
        let _tmp$164;
        if (_bind$138.$tag === 1) {
          const _ok = _bind$138;
          _tmp$164 = _ok._0;
        } else {
          return _bind$138;
        }
        const _tmp$165 = _tmp$164;
        const _tmp$166 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$109 = "object";
        const _p$110 = "";
        const _bind$139 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$163, "match", [_tmp$165, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$166, [_p$109, _p$110])]);
        if (_bind$139.$tag === 1) {
          const _ok = _bind$139;
          _ok._0;
        } else {
          return _bind$139;
        }
        const _p$111 = "/orders/0/id";
        const _bind$140 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_inspect$4, [_p$111]);
        if (_bind$140.$tag === 1) {
          const _ok = _bind$140;
          _ok._0;
        } else {
          return _bind$140;
        }
        const _tmp$167 = v_editor$4.val;
        const _p$112 = "900719925474099312345";
        const _p$113 = "900719925474099399999";
        const _bind$141 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_fixture$2, "replace", [_p$112, _p$113]);
        let _tmp$168;
        if (_bind$141.$tag === 1) {
          const _ok = _bind$141;
          _tmp$168 = _ok._0;
        } else {
          return _bind$141;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$167, "value", _tmp$168);
        const _tmp$169 = v_emit$4.val;
        const _p$114 = "input";
        const _bind$142 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$169, [_p$114, v_editor$4.val]);
        if (_bind$142.$tag === 1) {
          const _ok = _bind$142;
          _ok._0;
        } else {
          return _bind$142;
        }
        const _tmp$170 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _p$115 = "preview";
        const _bind$143 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_field$4, [_p$115]);
        let _tmp$171;
        if (_bind$143.$tag === 1) {
          const _ok = _bind$143;
          _tmp$171 = _ok._0;
        } else {
          return _bind$143;
        }
        const _tmp$172 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$171, "textContent");
        const _p$116 = "900719925474099399999";
        const _bind$144 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$170, "equal", [_tmp$172, _p$116]);
        if (_bind$144.$tag === 1) {
          const _ok = _bind$144;
          _ok._0;
        } else {
          return _bind$144;
        }
        const _p$117 = "download";
        const _bind$145 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control$4, [_p$117]);
        let _tmp$173;
        if (_bind$145.$tag === 1) {
          const _ok = _bind$145;
          _tmp$173 = _ok._0;
        } else {
          return _bind$145;
        }
        const _bind$146 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$173, "click", []);
        if (_bind$146.$tag === 1) {
          const _ok = _bind$146;
          _ok._0;
        } else {
          return _bind$146;
        }
        const _arg$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _tmp$174 = v_downloads$4.val;
        const _p$118 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
        const _bind$147 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$174, "at", [_p$118]);
        let _tmp$175;
        if (_bind$147.$tag === 1) {
          const _ok = _bind$147;
          _tmp$175 = _ok._0;
        } else {
          return _bind$147;
        }
        const _bind$148 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$175, "blob"), "text", []);
        let _tmp$176;
        if (_bind$148.$tag === 1) {
          const _ok = _bind$148;
          _tmp$176 = _ok._0;
        } else {
          return _bind$148;
        }
        const _bind$149 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$176, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$150 = _M0FP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs10initializeN16_2aasync__driverS879(new _M0DTP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs80_24vectie_2fmoondesk_2dweb_2fsource__json__explorer__dom__test__mjs_2einitializeL5StateS1488State__2(_cont_param$5, bindings$4, v_downloads$4, v_emit$4, v_timers$4, v_revoked$4, v_fixture$2, v_open$4, v_surface$4, v_editor$4, v_language$4, v_control$4, v_field$4, v_status$4, v_inspect$4, v_child$3, _cont$3, _err_cont$3, _arg$7));
            let _bind$151;
            if (_bind$150.$tag === 1) {
              const _ok = _bind$150;
              _bind$151 = _ok._0;
            } else {
              const _err$2 = _bind$150;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$151 === undefined) {
              return;
            } else {
              const _Some = _bind$151;
              const _payload = _Some;
              _cont$3(_payload);
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$177;
        if (_bind$149.$tag === 1) {
          const _ok = _bind$149;
          _tmp$177 = _ok._0;
        } else {
          return _bind$149;
        }
        const _tmp$178 = _tmp$177;
        if (_tmp$178.$tag === 1) {
          const _Some = _tmp$178;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs80_24vectie_2fmoondesk_2dweb_2fsource__json__explorer__dom__test__mjs_2einitializeL5StateS1488State__2(_payload, bindings$4, v_downloads$4, v_emit$4, v_timers$4, v_revoked$4, v_fixture$2, v_open$4, v_surface$4, v_editor$4, v_language$4, v_control$4, v_field$4, v_status$4, v_inspect$4, v_child$3, _cont$3, _err_cont$3, _arg$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      default: {
        const _State_4 = _state$2;
        const _arg$8 = _State_4._18;
        const _err_cont$4 = _State_4._17;
        const _cont$4 = _State_4._16;
        const v_child$4 = _State_4._15;
        const v_inspect$5 = _State_4._14;
        const v_status$5 = _State_4._13;
        const v_field$5 = _State_4._12;
        const v_control$5 = _State_4._11;
        const v_language$5 = _State_4._10;
        const v_editor$5 = _State_4._9;
        const v_surface$5 = _State_4._8;
        const v_open$5 = _State_4._7;
        const v_fixture$3 = _State_4._6;
        const v_revoked$5 = _State_4._5;
        const v_timers$5 = _State_4._4;
        const v_emit$5 = _State_4._3;
        const v_downloads$5 = _State_4._2;
        const bindings$5 = _State_4._1;
        const _cont_param$5 = _State_4._0;
        const _p$119 = "900719925474099312345";
        const _bind$150 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$8, "equal", [_cont_param$5, _p$119]);
        if (_bind$150.$tag === 1) {
          const _ok = _bind$150;
          _ok._0;
        } else {
          return _bind$150;
        }
        const _bind$151 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor$5.val, "value"), v_fixture$3]);
        if (_bind$151.$tag === 1) {
          const _ok = _bind$151;
          _ok._0;
        } else {
          return _bind$151;
        }
        const _bind$152 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_surface$5.val, "dataset"), "sourceRuntimeDirty"), _M0FP36vectie14moondesk_2dweb6bridge7missing]);
        if (_bind$152.$tag === 1) {
          const _ok = _bind$152;
          _ok._0;
        } else {
          return _bind$152;
        }
        const _p$120 = "parent";
        const _bind$153 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control$5, [_p$120]);
        let _tmp$179;
        if (_bind$153.$tag === 1) {
          const _ok = _bind$153;
          _tmp$179 = _ok._0;
        } else {
          return _bind$153;
        }
        const _bind$154 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$179, "click", []);
        if (_bind$154.$tag === 1) {
          const _ok = _bind$154;
          _ok._0;
        } else {
          return _bind$154;
        }
        const _p$121 = "download";
        const _bind$155 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control$5, [_p$121]);
        let _tmp$180;
        if (_bind$155.$tag === 1) {
          const _ok = _bind$155;
          _tmp$180 = _ok._0;
        } else {
          return _bind$155;
        }
        const _bind$156 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$180, "click", []);
        if (_bind$156.$tag === 1) {
          const _ok = _bind$156;
          _ok._0;
        } else {
          return _bind$156;
        }
        const _arg$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
        const _bind$157 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_downloads$5.val, _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "blob"), "text", []);
        let _tmp$181;
        if (_bind$157.$tag === 1) {
          const _ok = _bind$157;
          _tmp$181 = _ok._0;
        } else {
          return _bind$157;
        }
        const _bind$158 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$181, (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$159 = _M0FP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs10initializeN16_2aasync__driverS879(new _M0DTP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs80_24vectie_2fmoondesk_2dweb_2fsource__json__explorer__dom__test__mjs_2einitializeL5StateS1488State__3(_cont_param$6, bindings$5, v_downloads$5, v_emit$5, v_timers$5, v_revoked$5, v_fixture$3, v_open$5, v_surface$5, v_editor$5, v_language$5, v_control$5, v_field$5, v_status$5, v_inspect$5, v_child$4, _cont$4, _err_cont$4, _arg$9));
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
              _cont$4(_payload);
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$182;
        if (_bind$158.$tag === 1) {
          const _ok = _bind$158;
          _tmp$182 = _ok._0;
        } else {
          return _bind$158;
        }
        const _tmp$183 = _tmp$182;
        if (_tmp$183.$tag === 1) {
          const _Some = _tmp$183;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs80_24vectie_2fmoondesk_2dweb_2fsource__json__explorer__dom__test__mjs_2einitializeL5StateS1488State__3(_payload, bindings$5, v_downloads$5, v_emit$5, v_timers$5, v_revoked$5, v_fixture$3, v_open$5, v_surface$5, v_editor$5, v_language$5, v_control$5, v_field$5, v_status$5, v_inspect$5, v_child$4, _cont$4, _err_cont$4, _arg$9);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs10initialize(bindings) {
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$2 = "installed editor explores, selects, downloads and refreshes exact JSON draft values";
  const _p$3 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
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
    const v_active_surface = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _p$4 = (v_type, v_target, arg_2) => {
      const v_rest = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_2, () => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
      const object_616 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_616, "target", v_target);
      const _p$5 = "";
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_616, "key", _p$5);
      const _p$6 = () => {
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_616, "prevented", true);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_616, "preventDefault", _p$6);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_616, v_rest]);
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(v_listeners, "get", [v_type]), () => _M0FP36vectie14moondesk_2dweb6bridge4list([])));
      const _bind$6 = _bind$5.len;
      const _bind$7 = _bind$5.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$6) {
          const item_690 = _bind$7[_];
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(item_690, [object_616]);
          _tmp$4 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return object_616;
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
      const instance_864 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "create", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "prototype")]);
      const _p$6 = (v_key, v_value) => {
        _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_864, "attrs"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_key), v_value);
        const _p$7 = "data-";
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_key, "startsWith", [_p$7]))) {
          _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_864, "dataset"), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_dataset_key.val, [v_key])), v_value);
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_864, "setAttribute", _p$6);
      const _p$7 = (v_key) => {
        _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_864, "attrs"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_key));
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_864, "removeAttribute", _p$7);
      const _p$8 = (v_nodes) => {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_nodes);
        const _bind$6 = _bind$5.len;
        const _bind$7 = _bind$5.buf;
        let _tmp$4 = 0;
        while (true) {
          const _ = _tmp$4;
          if (_ < _bind$6) {
            const item_1354 = _bind$7[_];
            _M0FP36vectie14moondesk_2dweb6bridge3put(item_1354, "parentElement", instance_864);
            _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_864, "children"), "push", [item_1354]);
            _tmp$4 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_864, "append", _M0FP36vectie14moondesk_2dweb6bridge8variadic(_p$8));
      const _p$9 = (v_nodes) => {
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_864, "children", _M0FP36vectie14moondesk_2dweb6bridge4list([]));
        _M0FP36vectie14moondesk_2dweb6bridge4call(instance_864, "append", _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_nodes])]));
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_864, "replaceChildren", _M0FP36vectie14moondesk_2dweb6bridge8variadic(_p$9));
      const _p$10 = () => {
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(instance_864, "parentElement");
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_864, "parentElement"), "children");
        const _p$11 = (v_child) => {
          const _p$12 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_child, instance_864);
          return _p$12;
        };
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$4, "children", _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "filter", [_p$11]));
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_864, "isConnected", false);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_864, "remove", _p$10);
      const _p$11 = (v_selector) => {
        const _p$12 = ".source-editor";
        const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_selector, _p$12);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$13)) {
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(instance_864, "className");
          const _p$14 = "source-editor";
          const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$14);
          return _p$15;
        }
        const _p$14 = "code";
        const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_selector, _p$14);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$15)) {
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(instance_864, "tagName");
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
          v_value = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_864, "dataset"), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_dataset_key.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_match, _M0FP36vectie14moondesk_2dweb6bridge4text(1))])));
        } else {
          v_value = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_864, "attrs"), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_match, _M0FP36vectie14moondesk_2dweb6bridge4text(1))));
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
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_864, "matches", _p$11);
      const _p$12 = (v_selector) => _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(instance_864, "matches", [v_selector])) ? instance_864 : _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_864, "parentElement"), "closest", [v_selector]), () => _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_864, "closest", _p$12);
      const _p$13 = (v_selector) => {
        const _p$14 = " ";
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_selector, "includes", [_p$14]))) {
          const _p$15 = " ";
          const group_2299 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_selector, "split", [_p$15]);
          const v_first = _M0FP36vectie14moondesk_2dweb6bridge3get(group_2299, "0");
          const v_second = _M0FP36vectie14moondesk_2dweb6bridge3get(group_2299, "1");
          return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge4call(instance_864, "querySelector", [v_first]), "querySelectorAll", [v_second]), () => _M0FP36vectie14moondesk_2dweb6bridge4list([]));
        }
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(instance_864, "children");
        const _p$15 = (v_child) => _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_child, "matches", [v_selector])) ? _M0FP36vectie14moondesk_2dweb6bridge4list([v_child]) : _M0FP36vectie14moondesk_2dweb6bridge4list([])]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_child, "querySelectorAll", [v_selector])])]));
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "flatMap", [_p$15]);
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_864, "querySelectorAll", _p$13);
      const _p$14 = (v_selector) => _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(instance_864, "querySelectorAll", [v_selector]), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), () => _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_864, "querySelector", _p$14);
      const _p$15 = () => {
        _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "activeElement", instance_864);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_864, "focus", _p$15);
      const _p$16 = () => {
        const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(instance_864, "disabled"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$17)) {
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(instance_864, "tagName");
          const _p$18 = "a";
          const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$18);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$19)) {
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_downloads.val, "push", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(instance_864, "download") }, { _0: "blob", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(v_blobs.val, "get", [_M0FP36vectie14moondesk_2dweb6bridge3get(instance_864, "href")]) }], 2))]);
          } else {
            const _tmp$5 = v_emit.val;
            const _p$20 = "click";
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_p$20, instance_864]);
          }
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_864, "click", _p$16);
      const _p$17 = (v_event) => {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_emit.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "type"), instance_864]);
        return true;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_864, "dispatchEvent", _p$17);
      const _p$18 = (arg_0) => {
        const v_tag = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => {
          const _p$19 = "div";
          return _p$19;
        });
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_864, "tagName", v_tag);
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_864, "dataset", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_864, "children", _M0FP36vectie14moondesk_2dweb6bridge4list([]));
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_864, "attrs", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_864, "style", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
        const _p$19 = "";
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_864, "textContent", _p$19);
        const _p$20 = "";
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_864, "className", _p$20);
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_864, "disabled", false);
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_864, "isConnected", true);
        const _p$21 = () => _M0FP36vectie14moondesk_2dweb6bridge7missing;
        const _tmp$4 = { _0: "toggle", _1: _p$21 };
        const _p$22 = () => _M0FP36vectie14moondesk_2dweb6bridge7missing;
        const _tmp$5 = { _0: "add", _1: _p$22 };
        const _p$23 = () => _M0FP36vectie14moondesk_2dweb6bridge7missing;
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_864, "classList", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, { _0: "remove", _1: _p$23 }], 3)));
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_p$18, arguments$$);
      return instance_864;
    }, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    v__input.val = _M0FP36vectie14moondesk_2dweb6bridge15factory_2einner((arguments$$) => {
      const _tmp$4 = v__element.val;
      const _p$6 = () => {
        const _p$7 = "input";
        return _M0FP36vectie14moondesk_2dweb6bridge4list([_p$7]);
      };
      const instance_2898 = _M0FP36vectie14moondesk_2dweb6bridge17inherit__instance(_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_p$6, arguments$$));
      const _p$7 = () => {
        const _p$8 = "";
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_2898, "value", _p$8);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_p$7, arguments$$);
      return instance_2898;
    }, v__element.val);
    v__button.val = _M0FP36vectie14moondesk_2dweb6bridge15factory_2einner((arguments$$) => {
      const _tmp$4 = v__element.val;
      const _p$6 = () => {
        const _p$7 = "button";
        return _M0FP36vectie14moondesk_2dweb6bridge4list([_p$7]);
      };
      const instance_2982 = _M0FP36vectie14moondesk_2dweb6bridge17inherit__instance(_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_p$6, arguments$$));
      const _p$7 = () => _M0FP36vectie14moondesk_2dweb6bridge7missing;
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_p$7, arguments$$);
      return instance_2982;
    }, v__element.val);
    v__textarea.val = _M0FP36vectie14moondesk_2dweb6bridge15factory_2einner((arguments$$) => {
      const _tmp$4 = v__element.val;
      const _p$6 = () => {
        const _p$7 = "textarea";
        return _M0FP36vectie14moondesk_2dweb6bridge4list([_p$7]);
      };
      const instance_3051 = _M0FP36vectie14moondesk_2dweb6bridge17inherit__instance(_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_p$6, arguments$$));
      const _p$7 = (v_start, v_end, arg_2) => {
        const v_direction = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_2, () => {
          const _p$8 = "none";
          return _p$8;
        });
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3051, "selectionStart", v_start);
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3051, "selectionEnd", v_end);
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3051, "selectionDirection", v_direction);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3051, "setSelectionRange", _p$7);
      const _p$8 = () => {
        const _p$9 = "";
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3051, "value", _p$9);
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3051, "selectionStart", 1);
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3051, "selectionEnd", 4);
        const _p$10 = "backward";
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3051, "selectionDirection", _p$10);
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3051, "scrollTop", 12);
        _M0FP36vectie14moondesk_2dweb6bridge3put(instance_3051, "scrollLeft", 7);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_p$8, arguments$$);
      return instance_3051;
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
      const instance_4040 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "create", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "prototype")]);
      const _p$19 = () => _M0FP36vectie14moondesk_2dweb6bridge7missing;
      _M0FP36vectie14moondesk_2dweb6bridge3put(instance_4040, "observe", _p$19);
      return instance_4040;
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
      let group_5691;
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        group_5691 = _ok._0;
      } else {
        return _bind$12;
      }
      const v_surface = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge3get(group_5691, "surface"));
      const v_editor = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge3get(group_5691, "editor"));
      const v_language = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge3get(group_5691, "language"));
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
      const _p$32 = () => {
        const _p$33 = "status";
        return _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field, [_p$33]), "textContent");
      };
      const v_status = _p$32;
      const _p$33 = (v_pointer) => {
        const _p$34 = "pointer";
        _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field, [_p$34]), "value", v_pointer);
        const _p$35 = "go";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_control, [_p$35]), "click", []);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      const v_inspect = _p$33;
      const _p$34 = (v_pointer) => {
        const _p$35 = "children";
        const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_field, [_p$35]), "children");
        const _p$36 = (v_item) => {
          const _p$37 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "dataset"), "jsonTarget"), v_pointer);
          return _p$37;
        };
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$30, "find", [_p$36]);
      };
      const v_child = _p$34;
      const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$35 = "explorer";
      const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_field, [_p$35]);
      let _tmp$31;
      if (_bind$14.$tag === 1) {
        const _ok = _bind$14;
        _tmp$31 = _ok._0;
      } else {
        return _bind$14;
      }
      const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$31, "tagName");
      const _p$36 = "details";
      const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$30, "equal", [_tmp$32, _p$36]);
      if (_bind$15.$tag === 1) {
        const _ok = _bind$15;
        _ok._0;
      } else {
        return _bind$15;
      }
      const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_status, []);
      let _tmp$34;
      if (_bind$16.$tag === 1) {
        const _ok = _bind$16;
        _tmp$34 = _ok._0;
      } else {
        return _bind$16;
      }
      const _tmp$35 = _tmp$34;
      const _tmp$36 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$37 = "\\(root\\) · object";
      const _p$38 = "";
      const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$33, "match", [_tmp$35, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$36, [_p$37, _p$38])]);
      if (_bind$17.$tag === 1) {
        const _ok = _bind$17;
        _ok._0;
      } else {
        return _bind$17;
      }
      const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$39 = "children";
      const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_field, [_p$39]);
      let _tmp$38;
      if (_bind$18.$tag === 1) {
        const _ok = _bind$18;
        _tmp$38 = _ok._0;
      } else {
        return _bind$18;
      }
      const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$37, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$38, "children"), "length"), 5]);
      if (_bind$19.$tag === 1) {
        const _ok = _bind$19;
        _ok._0;
      } else {
        return _bind$19;
      }
      const _p$40 = "/orders";
      const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_child, [_p$40]);
      let _tmp$39;
      if (_bind$20.$tag === 1) {
        const _ok = _bind$20;
        _tmp$39 = _ok._0;
      } else {
        return _bind$20;
      }
      const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$39, "click", []);
      if (_bind$21.$tag === 1) {
        const _ok = _bind$21;
        _ok._0;
      } else {
        return _bind$21;
      }
      const _p$41 = "/orders/0";
      const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_child, [_p$41]);
      let _tmp$40;
      if (_bind$22.$tag === 1) {
        const _ok = _bind$22;
        _tmp$40 = _ok._0;
      } else {
        return _bind$22;
      }
      const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$40, "click", []);
      if (_bind$23.$tag === 1) {
        const _ok = _bind$23;
        _ok._0;
      } else {
        return _bind$23;
      }
      const _p$42 = "/orders/0/id";
      const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_child, [_p$42]);
      let _tmp$41;
      if (_bind$24.$tag === 1) {
        const _ok = _bind$24;
        _tmp$41 = _ok._0;
      } else {
        return _bind$24;
      }
      const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$41, "click", []);
      if (_bind$25.$tag === 1) {
        const _ok = _bind$25;
        _ok._0;
      } else {
        return _bind$25;
      }
      const _tmp$42 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$43 = "pointer";
      const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_field, [_p$43]);
      let _tmp$43;
      if (_bind$26.$tag === 1) {
        const _ok = _bind$26;
        _tmp$43 = _ok._0;
      } else {
        return _bind$26;
      }
      const _tmp$44 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$43, "value");
      const _p$44 = "/orders/0/id";
      const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$42, "equal", [_tmp$44, _p$44]);
      if (_bind$27.$tag === 1) {
        const _ok = _bind$27;
        _ok._0;
      } else {
        return _bind$27;
      }
      const _tmp$45 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$45 = "preview";
      const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_field, [_p$45]);
      let _tmp$46;
      if (_bind$28.$tag === 1) {
        const _ok = _bind$28;
        _tmp$46 = _ok._0;
      } else {
        return _bind$28;
      }
      const _tmp$47 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$46, "textContent");
      const _p$46 = "900719925474099312345";
      const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$45, "equal", [_tmp$47, _p$46]);
      if (_bind$29.$tag === 1) {
        const _ok = _bind$29;
        _ok._0;
      } else {
        return _bind$29;
      }
      const v_before_selection = _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "selectionStart"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "selectionEnd"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "selectionDirection")]);
      const _p$47 = "select";
      const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control, [_p$47]);
      let _tmp$48;
      if (_bind$30.$tag === 1) {
        const _ok = _bind$30;
        _tmp$48 = _ok._0;
      } else {
        return _bind$30;
      }
      const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$48, "click", []);
      if (_bind$31.$tag === 1) {
        const _ok = _bind$31;
        _ok._0;
      } else {
        return _bind$31;
      }
      const _tmp$49 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "value"), "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "selectionStart"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "selectionEnd")]);
      let _tmp$50;
      if (_bind$32.$tag === 1) {
        const _ok = _bind$32;
        _tmp$50 = _ok._0;
      } else {
        return _bind$32;
      }
      const _tmp$51 = _tmp$50;
      const _p$48 = "900719925474099312345";
      const _bind$33 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$49, "equal", [_tmp$51, _p$48]);
      if (_bind$33.$tag === 1) {
        const _ok = _bind$33;
        _ok._0;
      } else {
        return _bind$33;
      }
      const _tmp$52 = v_surface.val;
      const _p$49 = "[data-action=\"source-navigation-back\"]";
      const _bind$34 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$52, "querySelector", [_p$49]);
      let _tmp$53;
      if (_bind$34.$tag === 1) {
        const _ok = _bind$34;
        _tmp$53 = _ok._0;
      } else {
        return _bind$34;
      }
      const _bind$35 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$53, "click", []);
      if (_bind$35.$tag === 1) {
        const _ok = _bind$35;
        _ok._0;
      } else {
        return _bind$35;
      }
      const _bind$36 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "selectionStart"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "selectionEnd"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "selectionDirection")]), v_before_selection]);
      if (_bind$36.$tag === 1) {
        const _ok = _bind$36;
        _ok._0;
      } else {
        return _bind$36;
      }
      const _p$50 = "download";
      const _bind$37 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_control, [_p$50]);
      let _tmp$54;
      if (_bind$37.$tag === 1) {
        const _ok = _bind$37;
        _tmp$54 = _ok._0;
      } else {
        return _bind$37;
      }
      const _bind$38 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$54, "click", []);
      if (_bind$38.$tag === 1) {
        const _ok = _bind$38;
        _ok._0;
      } else {
        return _bind$38;
      }
      const _tmp$55 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$56 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_downloads.val, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "name");
      const _p$51 = "json-value.json";
      const _bind$39 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$55, "equal", [_tmp$56, _p$51]);
      if (_bind$39.$tag === 1) {
        const _ok = _bind$39;
        _ok._0;
      } else {
        return _bind$39;
      }
      const _tmp$57 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$58 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_downloads.val, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "blob"), "type");
      const _p$52 = "application/json;charset=utf-8";
      const _bind$40 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$57, "equal", [_tmp$58, _p$52]);
      if (_bind$40.$tag === 1) {
        const _ok = _bind$40;
        _ok._0;
      } else {
        return _bind$40;
      }
      const _arg = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$41 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_downloads.val, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "blob"), "text", []);
      let _tmp$59;
      if (_bind$41.$tag === 1) {
        const _ok = _bind$41;
        _tmp$59 = _ok._0;
      } else {
        return _bind$41;
      }
      const _bind$42 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$59, (_cont_param) => {
        let _err;
        _L: {
          const _bind$43 = _M0FP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs10initializeN16_2aasync__driverS879(new _M0DTP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs80_24vectie_2fmoondesk_2dweb_2fsource__json__explorer__dom__test__mjs_2einitializeL5StateS1488State__4(_cont_param, bindings, v_downloads, v_emit, v_timers, v_revoked, v_fixture, v_open, v_surface, v_editor, v_language, v_control, v_field, v_status, v_inspect, v_child, _cont$2, _err_cont$2, _arg));
          let _bind$44;
          if (_bind$43.$tag === 1) {
            const _ok = _bind$43;
            _bind$44 = _ok._0;
          } else {
            const _err$2 = _bind$43;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$44 === undefined) {
            return;
          } else {
            const _Some = _bind$44;
            const _payload = _Some;
            _cont$2(_payload);
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$60;
      if (_bind$42.$tag === 1) {
        const _ok = _bind$42;
        _tmp$60 = _ok._0;
      } else {
        return _bind$42;
      }
      const _tmp$61 = _tmp$60;
      if (_tmp$61.$tag === 1) {
        const _Some = _tmp$61;
        const _payload = _Some._0;
        return _M0FP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs10initializeN16_2aasync__driverS879(new _M0DTP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs80_24vectie_2fmoondesk_2dweb_2fsource__json__explorer__dom__test__mjs_2einitializeL5StateS1488State__4(_payload, bindings, v_downloads, v_emit, v_timers, v_revoked, v_fixture, v_open, v_surface, v_editor, v_language, v_control, v_field, v_status, v_inspect, v_child, _cont$2, _err_cont$2, _arg));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$12 = _M0FP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs10initializeN16_2aasync__driverS878(new _M0DTP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs80_24vectie_2fmoondesk_2dweb_2fsource__json__explorer__dom__test__mjs_2einitializeL5StateS1448State__0(_cont_param, v_original, v_original_create, v_original_revoke));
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
      return _M0FP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs10initializeN16_2aasync__driverS878(new _M0DTP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs80_24vectie_2fmoondesk_2dweb_2fsource__json__explorer__dom__test__mjs_2einitializeL5StateS1448State__0(_payload, v_original, v_original_create, v_original_revoke));
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$2, _p$3]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moondesk_2dweb38source__json__explorer__dom__test__mjs10initialize({meta: import.meta, "test": deskImport0["default"], "assert": deskImport1["default"], "readFileSync": deskImport2["readFileSync"], "installSourceEditorRuntime": deskImport3["installSourceEditorRuntime"]});
