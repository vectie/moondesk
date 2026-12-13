// Generated from ui/desk-web/specialist_portable_test_mjs/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "node:test"
import * as deskImport1 from "node:assert/strict"
import * as deskImport2 from "./specialist-builder.js"
import * as deskImport3 from "./specialist-portable.js"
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
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2078State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2078State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2078State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2078State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2418State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2418State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2418State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2418State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2978State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2978State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2978State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2978State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2978State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2978State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2978State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2978State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2978State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2978State__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS3918State__0(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS3918State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS3918State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS3918State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS3918State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS3918State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS3918State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS3918State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS4658State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS4658State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS4659_2afor__1(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS4659_2afor__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS4658State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS4658State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS4658State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS4658State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5249_2afor__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5249_2afor__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__5.prototype.$tag = 5;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__6(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__6.prototype.$tag = 6;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__7(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__7.prototype.$tag = 7;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__8(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__8.prototype.$tag = 8;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__9(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__9.prototype.$tag = 9;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5249State__10(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5249State__10.prototype.$tag = 10;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7058State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7058State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7058State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7058State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7059_2afor__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7059_2afor__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7058State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7058State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7058State__4(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7058State__4.prototype.$tag = 4;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7879_2afor__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7879_2afor__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__5.prototype.$tag = 5;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__6(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__6.prototype.$tag = 6;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__7(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__7.prototype.$tag = 7;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__8(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__8.prototype.$tag = 8;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__9(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__9.prototype.$tag = 9;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS9698State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS9698State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS9699_2afor__1(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS9699_2afor__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS9698State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS9698State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS9698State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS9698State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS9698State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS9698State__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS10608State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS10608State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS10608State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS10608State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS10608State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS10608State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS10608State__3(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS10608State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS10608State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS10608State__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS11598State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS11598State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS11598State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS11598State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS11598State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS11598State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS11598State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS11598State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS11598State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS11598State__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS11598State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS11598State__5.prototype.$tag = 5;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS12788State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS12788State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS12788State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS12788State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS13288State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS13288State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS13288State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS13288State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2808State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2808State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS11438State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS11438State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS13118State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS13118State__0.prototype.$tag = 0;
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
function _M0FP36vectie14moondesk_2dweb6bridge8or__else(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge7present(item) ? item : f();
}
function _M0FP36vectie14moondesk_2dweb6bridge9defaultedHRPC15error5Error(item, f) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) ? f() : new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(item);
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
function _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(callback, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge6invoke(callback, args));
}
function _M0FP36vectie14moondesk_2dweb6bridge7resolve(item, _cont, _err_cont) {
  return _M0FP36vectie14moondesk_2dweb6bridge4wait(() => item, _cont, _err_cont);
}
function _M0FP36vectie14moondesk_2dweb6bridge8variadic(f) {
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Proxy");
  const _p$2 = (_discard_, _discard_$2, args) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(f, [args]);
  return _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [f, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "apply", _1: _p$2 }], 1))]);
}
function _M0FP36vectie14moondesk_2dweb6bridge13checked__call(target, key, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge4call(target, key, args));
}
function _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(target, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge9construct(target, args));
}
function _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS848(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const _arg = _State_0._3;
      const v_h = _State_0._2;
      const bindings = _State_0._1;
      const _cont_param = _State_0._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_cont_param, true]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c");
      const _p$2 = "destination-workspace";
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "chooseImportBook", [_p$2]);
      let _tmp$5;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$5 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$5, true]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._7;
      const _cont = _State_1._6;
      const v_record = _State_1._5;
      const v_h = _State_1._4;
      const v_encoded = _State_1._3;
      const v_file = _State_1._2;
      const bindings = _State_1._1;
      const _arg = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c");
      const _tmp$4 = v_file.val;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_encoded.val, [v_record]);
      let _tmp$5;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$5 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$4, [_tmp$5]);
      let _tmp$6;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$6 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "importCreatorFile", [_tmp$6]);
      let _tmp$7;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$7 = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$7, (_cont_param) => {
        let _err;
        _L: {
          const _bind$7 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS848(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2078State__0(_cont_param, bindings, v_h, _arg));
          let _tmp$8;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$8 = _ok._0;
          } else {
            const _err$2 = _bind$7;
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
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$8 = _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$9 = _tmp$8;
      if (_tmp$9.$tag === 1) {
        const _Some = _tmp$9;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2078State__0(_payload, bindings, v_h, _arg);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS849(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const _arg = _State_0._1;
      const _cont_param = _State_0._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_cont_param, true]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._4;
      const _cont = _State_1._3;
      const v_h = _State_1._2;
      const bindings = _State_1._1;
      const _arg = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "useImportedCreator", []);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS849(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2418State__0(_cont_param, _arg));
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
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2418State__0(_payload, _arg);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS850(_state) {
  const _State_0 = _state;
  const v_h = _State_0._3;
  const v_source = _State_0._2;
  const bindings = _State_0._1;
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c");
  const _p$2 = "source";
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "reopen", [_p$2]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c");
  const _p$3 = "topic";
  const _p$4 = "private transient value";
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "editTaskInput", [_p$3, _p$4]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "revise", []);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c");
  const _p$5 = "purpose";
  const _p$6 = "unsaved private purpose";
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "edit", [_p$5, _p$6]);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c");
  const _p$7 = "source";
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "exportSaved", [_p$7]);
  let v_packet;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    v_packet = _ok._0;
  } else {
    return _bind$7;
  }
  const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_packet, "content")]);
  let v_data;
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    v_data = _ok._0;
  } else {
    return _bind$8;
  }
  const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_data, "contract"), _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "portableContract")]);
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _ok._0;
  } else {
    return _bind$9;
  }
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_data, "creator");
  const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_source.val, []);
  let _tmp$8;
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _tmp$8 = _ok._0;
  } else {
    return _bind$10;
  }
  const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "deepEqual", [_tmp$7, _tmp$8]);
  if (_bind$11.$tag === 1) {
    const _ok = _bind$11;
    _ok._0;
  } else {
    return _bind$11;
  }
  const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_packet, "filename");
  const _p$8 = "Creator-source-r4.creator.json";
  const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "equal", [_tmp$10, _p$8]);
  if (_bind$12.$tag === 1) {
    const _ok = _bind$12;
    _ok._0;
  } else {
    return _bind$12;
  }
  const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_packet, "content");
  const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
  const _p$9 = "never-export-this|private transient|unsaved private|original-library";
  const _p$10 = "";
  const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$11, "doesNotMatch", [_tmp$12, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$13, [_p$9, _p$10])]);
  if (_bind$13.$tag === 1) {
    const _ok = _bind$13;
    _ok._0;
  } else {
    return _bind$13;
  }
  const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "reads");
  const _p$11 = (v_key) => {
    const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_key, _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "key"));
    return _p$12;
  };
  const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$15, "every", [_p$11]);
  let _tmp$16;
  if (_bind$14.$tag === 1) {
    const _ok = _bind$14;
    _tmp$16 = _ok._0;
  } else {
    return _bind$14;
  }
  const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$14, "ok", [_tmp$16]);
  if (_bind$15.$tag === 1) {
    const _ok = _bind$15;
    _ok._0;
  } else {
    return _bind$15;
  }
  const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "writes"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
  if (_bind$16.$tag === 1) {
    const _ok = _bind$16;
    _ok._0;
  } else {
    return _bind$16;
  }
  const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dispatches"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
  if (_bind$17.$tag === 1) {
    const _ok = _bind$17;
    _ok._0;
  } else {
    return _bind$17;
  }
  const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c");
  const _p$12 = "not-saved";
  const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$18, "exportSaved", [_p$12]);
  let _tmp$19;
  if (_bind$18.$tag === 1) {
    const _ok = _bind$18;
    _tmp$19 = _ok._0;
  } else {
    return _bind$18;
  }
  const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$17, "equal", [_tmp$19, false]);
  if (_bind$19.$tag === 1) {
    const _ok = _bind$19;
    _ok._0;
  } else {
    return _bind$19;
  }
  const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "storage");
  const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "key");
  const _p$13 = "{}";
  const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$20, "setItem", [_tmp$21, _p$13]);
  if (_bind$20.$tag === 1) {
    const _ok = _bind$20;
    _ok._0;
  } else {
    return _bind$20;
  }
  const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c");
  const _p$14 = "source";
  const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$23, "exportSaved", [_p$14]);
  let _tmp$24;
  if (_bind$21.$tag === 1) {
    const _ok = _bind$21;
    _tmp$24 = _ok._0;
  } else {
    return _bind$21;
  }
  const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$22, "equal", [_tmp$24, false]);
  if (_bind$22.$tag === 1) {
    const _ok = _bind$22;
    _ok._0;
  } else {
    return _bind$22;
  }
  const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "status");
  const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
  const _p$15 = "changed";
  const _p$16 = "";
  const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$25, "match", [_tmp$26, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$27, [_p$15, _p$16])]);
  if (_bind$23.$tag === 1) {
    const _ok = _bind$23;
    _ok._0;
  } else {
    return _bind$23;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS851(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_fresh = _State_0._2;
        const bindings = _State_0._1;
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_fresh, "c");
        const _p$2 = "local-1";
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "reopen", [_p$2]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_fresh, "c"), "state"), "created"), "imported_from"), "source_id");
        const _p$3 = "source";
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "equal", [_tmp$5, _p$3]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_fresh, "c"), "state"), "taskValues"), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_fresh, "c");
        const _p$4 = "local-1";
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "exportSaved", [_p$4]);
        let _tmp$9;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$9 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$9, "content")]);
        let _tmp$10;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$10 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$10, "creator"), "id");
        const _p$5 = "local-1";
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "equal", [_tmp$11, _p$5]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _arg = _State_1._10;
        const _err_cont = _State_1._9;
        const _cont = _State_1._8;
        const v_h = _State_1._7;
        const v_existing = _State_1._6;
        const v_records = _State_1._5;
        const v_workspace = _State_1._4;
        const v_setup = _State_1._3;
        const v_source = _State_1._2;
        const bindings$2 = _State_1._1;
        const _cont_param = _State_1._0;
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_cont_param, false]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const group_5110 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dispatches"), _M0FP36vectie14moondesk_2dweb6bridge4text(0));
        const v_action = _M0FP36vectie14moondesk_2dweb6bridge3get(group_5110, "0");
        v_workspace.val = _M0FP36vectie14moondesk_2dweb6bridge3get(group_5110, "1");
        const v_prompt = _M0FP36vectie14moondesk_2dweb6bridge3get(group_5110, "2");
        const v_encoded = _M0FP36vectie14moondesk_2dweb6bridge3get(group_5110, "3");
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [v_encoded]);
        let v_binding;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          v_binding = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _p$6 = "prepare-specialist";
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$12, "equal", [v_action, _p$6]);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _tmp$14 = v_workspace.val;
        const _p$7 = "destination-workspace";
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$13, "equal", [_tmp$14, _p$7]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_binding, "library_scope"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "scope")]);
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_binding, "knowledge_paths");
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_source.val, []);
        let _tmp$17;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$17 = _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$15, "deepEqual", [_tmp$16, _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$17, "knowledge_paths")]);
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$8 = "File provenance is unverified";
        const _p$9 = "";
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$18, "match", [v_prompt, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$19, [_p$8, _p$9])]);
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _ok._0;
        } else {
          return _bind$16;
        }
        const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$10 = "grants no tools, access";
        const _p$11 = "";
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$20, "match", [v_prompt, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$21, [_p$10, _p$11])]);
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c");
        const _p$12 = "specialist-error";
        const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
        const _tmp$24 = { _0: "request_id", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_binding, "request_id") };
        const _p$13 = "Finish unsaved Code work first.";
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$23, "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$24, { _0: "message", _1: _p$13 }], 2))]);
        let _tmp$25;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$25 = _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$22, "receive", [_p$12, _tmp$25]);
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "status");
        const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$14 = "unsaved Code";
        const _p$15 = "";
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$26, "match", [_tmp$27, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$28, [_p$14, _p$15])]);
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _ok._0;
        } else {
          return _bind$20;
        }
        const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "created"), "id");
        const _p$16 = "local-1";
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$29, "equal", [_tmp$30, _p$16]);
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _ok._0;
        } else {
          return _bind$21;
        }
        const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "save", []);
        let _tmp$32;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$32 = _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$31, "equal", [_tmp$32, true]);
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _ok._0;
        } else {
          return _bind$23;
        }
        const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "storage"), "getItem", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "key")]);
        let _tmp$34;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$34 = _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$33, "parse", [_tmp$34]);
        let _tmp$35;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _tmp$35 = _ok._0;
        } else {
          return _bind$25;
        }
        v_records.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$35, "records");
        const _tmp$36 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _tmp$37 = v_records.val;
        const _p$17 = (v_item) => {
          const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "id"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_existing, "id"));
          return _p$18;
        };
        const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$37, "find", [_p$17]);
        let _tmp$38;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _tmp$38 = _ok._0;
        } else {
          return _bind$26;
        }
        const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$36, "deepEqual", [_tmp$38, v_existing]);
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _ok._0;
        } else {
          return _bind$27;
        }
        const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_records.val, "length"), 2]);
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _ok._0;
        } else {
          return _bind$28;
        }
        const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_setup.val, [_M0FP36vectie14moondesk_2dweb6bridge4list([]), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "storage", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "storage") }], 1))]);
        let v_fresh$2;
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          v_fresh$2 = _ok._0;
        } else {
          return _bind$29;
        }
        const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_fresh$2, "c"), "open", []);
        let _tmp$39;
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _tmp$39 = _ok._0;
        } else {
          return _bind$30;
        }
        const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$39, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$32 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS851(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2978State__0(_cont_param$2, bindings$2, v_fresh$2));
            let _tmp$40;
            if (_bind$32.$tag === 1) {
              const _ok = _bind$32;
              _tmp$40 = _ok._0;
            } else {
              const _err$2 = _bind$32;
              _err = _err$2._0;
              break _L$2;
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
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _tmp$40 = _ok._0;
        } else {
          return _bind$31;
        }
        const _tmp$41 = _tmp$40;
        if (_tmp$41.$tag === 1) {
          const _Some = _tmp$41;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2978State__0(_payload, bindings$2, v_fresh$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _arg$2 = _State_2._10;
        const _err_cont$2 = _State_2._9;
        const _cont$2 = _State_2._8;
        const v_h$2 = _State_2._7;
        const v_existing$2 = _State_2._6;
        const v_records$2 = _State_2._5;
        const v_workspace$2 = _State_2._4;
        const v_setup$2 = _State_2._3;
        const v_source$2 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$2, "equal", [_cont_param$2, true]);
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _ok._0;
        } else {
          return _bind$32;
        }
        const _arg$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _bind$33 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "c"), "tryExample", []);
        let _tmp$42;
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          _tmp$42 = _ok._0;
        } else {
          return _bind$33;
        }
        const _bind$34 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$42, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$35 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS851(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2978State__1(_cont_param$3, bindings$3, v_source$2, v_setup$2, v_workspace$2, v_records$2, v_existing$2, v_h$2, _cont$2, _err_cont$2, _arg$3));
            let _tmp$43;
            if (_bind$35.$tag === 1) {
              const _ok = _bind$35;
              _tmp$43 = _ok._0;
            } else {
              const _err$2 = _bind$35;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$44 = _tmp$43;
            if (_tmp$44.$tag === 1) {
              const _Some = _tmp$44;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$43;
        if (_bind$34.$tag === 1) {
          const _ok = _bind$34;
          _tmp$43 = _ok._0;
        } else {
          return _bind$34;
        }
        const _tmp$44 = _tmp$43;
        if (_tmp$44.$tag === 1) {
          const _Some = _tmp$44;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2978State__1(_payload, bindings$3, v_source$2, v_setup$2, v_workspace$2, v_records$2, v_existing$2, v_h$2, _cont$2, _err_cont$2, _arg$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _arg$4 = _State_3._10;
        const _err_cont$3 = _State_3._9;
        const _cont$3 = _State_3._8;
        const v_h$3 = _State_3._7;
        const v_existing$3 = _State_3._6;
        const v_records$3 = _State_3._5;
        const v_workspace$3 = _State_3._4;
        const v_setup$3 = _State_3._3;
        const v_source$3 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _cont_param$3 = _State_3._0;
        const _bind$35 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$4, "equal", [_cont_param$3, true]);
        if (_bind$35.$tag === 1) {
          const _ok = _bind$35;
          _ok._0;
        } else {
          return _bind$35;
        }
        const _bind$36 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "c"), "state"), "draft"), "id"), _M0FP36vectie14moondesk_2dweb6bridge7missing]);
        if (_bind$36.$tag === 1) {
          const _ok = _bind$36;
          _ok._0;
        } else {
          return _bind$36;
        }
        const _bind$37 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "c"), "state"), "draft"), "revision"), _M0FP36vectie14moondesk_2dweb6bridge7missing]);
        if (_bind$37.$tag === 1) {
          const _ok = _bind$37;
          _ok._0;
        } else {
          return _bind$37;
        }
        const _tmp$45 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _tmp$46 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "c"), "state"), "draft"), "book"), "workspace_id");
        const _p$18 = "destination-workspace";
        const _bind$38 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$45, "equal", [_tmp$46, _p$18]);
        if (_bind$38.$tag === 1) {
          const _ok = _bind$38;
          _ok._0;
        } else {
          return _bind$38;
        }
        const _tmp$47 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "c"), "state"), "draft"), "book"), "name");
        const _p$19 = "Installed Book";
        const _bind$39 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$47, "equal", [_tmp$48, _p$19]);
        if (_bind$39.$tag === 1) {
          const _ok = _bind$39;
          _ok._0;
        } else {
          return _bind$39;
        }
        const _tmp$49 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _tmp$50 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "c"), "state"), "draft"), "task_form");
        const _bind$40 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_source$3.val, []);
        let _tmp$51;
        if (_bind$40.$tag === 1) {
          const _ok = _bind$40;
          _tmp$51 = _ok._0;
        } else {
          return _bind$40;
        }
        const _bind$41 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$49, "deepEqual", [_tmp$50, _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$51, "task_form")]);
        if (_bind$41.$tag === 1) {
          const _ok = _bind$41;
          _ok._0;
        } else {
          return _bind$41;
        }
        const _bind$42 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "c"), "state"), "draft"), "imported_from"), "source_revision"), 4]);
        if (_bind$42.$tag === 1) {
          const _ok = _bind$42;
          _ok._0;
        } else {
          return _bind$42;
        }
        const _tmp$52 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _bind$43 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "c"), "create", []);
        let _tmp$53;
        if (_bind$43.$tag === 1) {
          const _ok = _bind$43;
          _tmp$53 = _ok._0;
        } else {
          return _bind$43;
        }
        const _bind$44 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$52, "equal", [_tmp$53, true]);
        if (_bind$44.$tag === 1) {
          const _ok = _bind$44;
          _ok._0;
        } else {
          return _bind$44;
        }
        const _bind$45 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "c"), "state"), "created"), "revision"), 1]);
        if (_bind$45.$tag === 1) {
          const _ok = _bind$45;
          _ok._0;
        } else {
          return _bind$45;
        }
        const _tmp$54 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _tmp$55 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "c"), "state"), "created"), "id");
        const _p$20 = "local-1";
        const _bind$46 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$54, "equal", [_tmp$55, _p$20]);
        if (_bind$46.$tag === 1) {
          const _ok = _bind$46;
          _ok._0;
        } else {
          return _bind$46;
        }
        const _arg$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _bind$47 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "c"), "tryExample", []);
        let _tmp$56;
        if (_bind$47.$tag === 1) {
          const _ok = _bind$47;
          _tmp$56 = _ok._0;
        } else {
          return _bind$47;
        }
        const _bind$48 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$56, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$49 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS851(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2978State__2(_cont_param$4, bindings$4, v_source$3, v_setup$3, v_workspace$3, v_records$3, v_existing$3, v_h$3, _cont$3, _err_cont$3, _arg$5));
            let _tmp$57;
            if (_bind$49.$tag === 1) {
              const _ok = _bind$49;
              _tmp$57 = _ok._0;
            } else {
              const _err$2 = _bind$49;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$58 = _tmp$57;
            if (_tmp$58.$tag === 1) {
              const _Some = _tmp$58;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$57;
        if (_bind$48.$tag === 1) {
          const _ok = _bind$48;
          _tmp$57 = _ok._0;
        } else {
          return _bind$48;
        }
        const _tmp$58 = _tmp$57;
        if (_tmp$58.$tag === 1) {
          const _Some = _tmp$58;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2978State__2(_payload, bindings$4, v_source$3, v_setup$3, v_workspace$3, v_records$3, v_existing$3, v_h$3, _cont$3, _err_cont$3, _arg$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._9;
        const _cont$4 = _State_4._8;
        const v_h$4 = _State_4._7;
        const v_existing$4 = _State_4._6;
        const v_records$4 = _State_4._5;
        const v_workspace$4 = _State_4._4;
        const v_setup$4 = _State_4._3;
        const v_source$4 = _State_4._2;
        const bindings$5 = _State_4._1;
        const _bind$49 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$4, "c"), "state"), "created"), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
        if (_bind$49.$tag === 1) {
          const _ok = _bind$49;
          _ok._0;
        } else {
          return _bind$49;
        }
        const _bind$50 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$4, "writes"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
        if (_bind$50.$tag === 1) {
          const _ok = _bind$50;
          _ok._0;
        } else {
          return _bind$50;
        }
        const _bind$51 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$4, "dispatches"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
        if (_bind$51.$tag === 1) {
          const _ok = _bind$51;
          _ok._0;
        } else {
          return _bind$51;
        }
        const _tmp$59 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
        const _tmp$60 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$4, "c"), "state"), "portableImport"), "workspace");
        const _p$21 = "destination-workspace";
        const _bind$52 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$59, "equal", [_tmp$60, _p$21]);
        if (_bind$52.$tag === 1) {
          const _ok = _bind$52;
          _ok._0;
        } else {
          return _bind$52;
        }
        const _arg$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
        const _bind$53 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$4, "c"), "useImportedCreator", []);
        let _tmp$61;
        if (_bind$53.$tag === 1) {
          const _ok = _bind$53;
          _tmp$61 = _ok._0;
        } else {
          return _bind$53;
        }
        const _bind$54 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$61, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$55 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS851(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2978State__3(_cont_param$4, bindings$5, v_source$4, v_setup$4, v_workspace$4, v_records$4, v_existing$4, v_h$4, _cont$4, _err_cont$4, _arg$6));
            let _tmp$62;
            if (_bind$55.$tag === 1) {
              const _ok = _bind$55;
              _tmp$62 = _ok._0;
            } else {
              const _err$2 = _bind$55;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$63 = _tmp$62;
            if (_tmp$63.$tag === 1) {
              const _Some = _tmp$63;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$62;
        if (_bind$54.$tag === 1) {
          const _ok = _bind$54;
          _tmp$62 = _ok._0;
        } else {
          return _bind$54;
        }
        const _tmp$63 = _tmp$62;
        if (_tmp$63.$tag === 1) {
          const _Some = _tmp$63;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2978State__3(_payload, bindings$5, v_source$4, v_setup$4, v_workspace$4, v_records$4, v_existing$4, v_h$4, _cont$4, _err_cont$4, _arg$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS852(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_h = _State_0._6;
        const v_origin = _State_0._5;
        const v_composed = _State_0._4;
        const v_stages = _State_0._3;
        const v_book = _State_0._2;
        const bindings = _State_0._1;
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "create", []);
        let _tmp$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$4, true]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "save", []);
        let _tmp$6;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$6 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "equal", [_tmp$6, true]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const v_actual = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "created");
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_actual, "id");
        const _p$2 = "local-1";
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "equal", [_tmp$8, _p$2]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_actual, "revision"), 1]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_actual, "variant"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_composed, "variant")]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_actual, "task_form"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_composed, "task_form")]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_actual, "composition"), "stages");
        const _p$3 = (v_stage, v_index) => {
          const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
          const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_stage, "source");
          const object_7645 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_7645, _M0FP36vectie14moondesk_2dweb6bridge3get(v_stages, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index))]);
          const object_7671 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_7671, v_book]);
          const _p$4 = "destination-workspace";
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_7671, "workspace_id", _p$4);
          const _p$5 = "Installed Book";
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_7671, "name", _p$5);
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_7645, "book", object_7671);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "deepEqual", [_tmp$11, object_7645]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_stage, "handoff"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_composed, "composition"), "stages"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_index)), "handoff")]);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "forEach", [_p$3]);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "specialistBrief"), [v_actual]);
        let _tmp$11;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$11 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$12 = _tmp$11;
        const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$4 = "Stage 1 output";
        const _p$5 = "";
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "match", [_tmp$12, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$13, [_p$4, _p$5])]);
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "specialistBrief"), [v_actual]);
        let _tmp$15;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$15 = _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$16 = _tmp$15;
        const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$6 = "Source specialist: critic · revision 4";
        const _p$7 = "";
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$14, "match", [_tmp$16, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$17, [_p$6, _p$7])]);
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "records"), "length"), 1]);
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_origin, "c"), "state"), "records"), _M0FP36vectie14moondesk_2dweb6bridge4list([v_composed])]);
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _ok._0;
        } else {
          return _bind$17;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._8;
        const _cont = _State_1._7;
        const v_h$2 = _State_1._6;
        const v_origin$2 = _State_1._5;
        const v_composed$2 = _State_1._4;
        const v_stages$2 = _State_1._3;
        const v_book$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "c");
        const _p$8 = "destination-workspace";
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$18, "chooseImportBook", [_p$8]);
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "c"), "useImportedCreator", []);
        let _tmp$19;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$19 = _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$19, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$21 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS852(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS3918State__0(_cont_param, bindings$2, v_book$2, v_stages$2, v_composed$2, v_origin$2, v_h$2));
            let _tmp$20;
            if (_bind$21.$tag === 1) {
              const _ok = _bind$21;
              _tmp$20 = _ok._0;
            } else {
              const _err$2 = _bind$21;
              _err = _err$2._0;
              break _L$2;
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
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS3918State__0(_payload, bindings$2, v_book$2, v_stages$2, v_composed$2, v_origin$2, v_h$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._10;
        const _cont$2 = _State_2._9;
        const v_h$3 = _State_2._8;
        const v_packet = _State_2._7;
        const v_origin$3 = _State_2._6;
        const v_composed$3 = _State_2._5;
        const v_stages$3 = _State_2._4;
        const v_book$3 = _State_2._3;
        const v_file = _State_2._2;
        const bindings$3 = _State_2._1;
        const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "c");
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_file.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_packet, "content")]);
        let _tmp$23;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$23 = _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$22, "importCreatorFile", [_tmp$23]);
        let _tmp$24;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$24 = _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$24, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$24 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS852(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS3918State__1(_cont_param, bindings$3, v_book$3, v_stages$3, v_composed$3, v_origin$3, v_h$3, _cont$2, _err_cont$2));
            let _tmp$25;
            if (_bind$24.$tag === 1) {
              const _ok = _bind$24;
              _tmp$25 = _ok._0;
            } else {
              const _err$2 = _bind$24;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$26 = _tmp$25;
            if (_tmp$26.$tag === 1) {
              const _Some = _tmp$26;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$25;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$25 = _ok._0;
        } else {
          return _bind$23;
        }
        const _tmp$26 = _tmp$25;
        if (_tmp$26.$tag === 1) {
          const _Some = _tmp$26;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS3918State__1(_payload, bindings$3, v_book$3, v_stages$3, v_composed$3, v_origin$3, v_h$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._9;
        const _cont$3 = _State_3._8;
        const v_origin$4 = _State_3._7;
        const v_composed$4 = _State_3._6;
        const v_stages$4 = _State_3._5;
        const v_book$4 = _State_3._4;
        const v_setup = _State_3._3;
        const v_file$2 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_origin$4, "c");
        const _p$9 = "composed";
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$27, "exportSaved", [_p$9]);
        let v_packet$2;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          v_packet$2 = _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_setup.val, []);
        let v_h$4;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          v_h$4 = _ok._0;
        } else {
          return _bind$25;
        }
        const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$4, "c"), "open", []);
        let _tmp$28;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _tmp$28 = _ok._0;
        } else {
          return _bind$26;
        }
        const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$28, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$28 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS852(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS3918State__2(_cont_param, bindings$4, v_file$2, v_book$4, v_stages$4, v_composed$4, v_origin$4, v_packet$2, v_h$4, _cont$3, _err_cont$3));
            let _tmp$29;
            if (_bind$28.$tag === 1) {
              const _ok = _bind$28;
              _tmp$29 = _ok._0;
            } else {
              const _err$2 = _bind$28;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$30 = _tmp$29;
            if (_tmp$30.$tag === 1) {
              const _Some = _tmp$30;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$29;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _tmp$29 = _ok._0;
        } else {
          return _bind$27;
        }
        const _tmp$30 = _tmp$29;
        if (_tmp$30.$tag === 1) {
          const _Some = _tmp$30;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS3918State__2(_payload, bindings$4, v_file$2, v_book$4, v_stages$4, v_composed$4, v_origin$4, v_packet$2, v_h$4, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS853(_cont, _state) {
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
        const v_setup = _$42$for_1._5;
        const v_encoded = _$42$for_1._4;
        const v_file = _$42$for_1._3;
        const v_source = _$42$for_1._2;
        const bindings = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$4) {
          const item_9221 = _bind$3[_];
          const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_setup.val, []);
          let v_h;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            v_h = _ok._0;
          } else {
            return _bind$5;
          }
          const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "open", []);
          let _tmp$3;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$3 = _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$8 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS853(_cont, new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS4658State__3(_cont_param, bindings, v_source, v_file, v_encoded, v_setup, item_9221, v_h, _, _bind$4, _bind$3, _cont, _err_cont));
              let _tmp$4;
              if (_bind$8.$tag === 1) {
                const _ok = _bind$8;
                _tmp$4 = _ok._0;
              } else {
                const _err$2 = _bind$8;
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
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$4 = _ok._0;
          } else {
            return _bind$7;
          }
          const _tmp$5 = _tmp$4;
          if (_tmp$5.$tag === 1) {
            const _Some = _tmp$5;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS4658State__3(_payload, bindings, v_source, v_file, v_encoded, v_setup, item_9221, v_h, _, _bind$4, _bind$3, _cont, _err_cont);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS4658State__0(undefined);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _arg = _State_2._12;
        const _err_cont$2 = _State_2._11;
        const _bind$5 = _State_2._10;
        const _bind$6 = _State_2._9;
        const _$2 = _State_2._8;
        const v_before = _State_2._7;
        const v_h = _State_2._6;
        const v_setup$2 = _State_2._5;
        const v_encoded$2 = _State_2._4;
        const v_file$2 = _State_2._3;
        const v_source$2 = _State_2._2;
        const bindings$2 = _State_2._1;
        const _cont_param = _State_2._0;
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_cont_param, false]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "draft"), "purpose");
        const _p$2 = "Keep this draft";
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$4, _p$2]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "portableImport"), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "storage"), "getItem", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "key")]);
        let _tmp$6;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$6 = _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "equal", [_tmp$6, v_before]);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dispatches"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS4659_2afor__1(_$2 + 1 | 0, bindings$2, v_source$2, v_file$2, v_encoded$2, v_setup$2, _bind$6, _bind$5, _err_cont$2);
        continue _L;
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._12;
        const _cont$2 = _State_3._11;
        const _bind$13 = _State_3._10;
        const _bind$14 = _State_3._9;
        const _$3 = _State_3._8;
        const v_h$2 = _State_3._7;
        const v_mutate = _State_3._6;
        const v_setup$3 = _State_3._5;
        const v_encoded$3 = _State_3._4;
        const v_file$3 = _State_3._3;
        const v_source$3 = _State_3._2;
        const bindings$3 = _State_3._1;
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "c");
        const _p$3 = "purpose";
        const _p$4 = "Keep this draft";
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "edit", [_p$3, _p$4]);
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "storage"), "getItem", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "key")]);
        let v_before$2;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          v_before$2 = _ok._0;
        } else {
          return _bind$16;
        }
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
        const _tmp$9 = v_encoded$3.val;
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_source$3.val, []);
        let _tmp$10;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$10 = _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$9, [_tmp$10]);
        let _tmp$11;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$11 = _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "parse", [_tmp$11]);
        let v_data;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          v_data = _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_mutate, [v_data]);
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _ok._0;
        } else {
          return _bind$20;
        }
        const _arg$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "c");
        const _tmp$13 = v_file$3.val;
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_data]);
        let _tmp$14;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$14 = _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$13, [_tmp$14]);
        let _tmp$15;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$15 = _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$12, "importCreatorFile", [_tmp$15]);
        let _tmp$16;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$16 = _ok._0;
        } else {
          return _bind$23;
        }
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$16, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$25 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS853(_cont, new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS4658State__2(_cont_param$2, bindings$3, v_source$3, v_file$3, v_encoded$3, v_setup$3, v_h$2, v_before$2, _$3, _bind$14, _bind$13, _err_cont$3, _arg$2));
            let _tmp$17;
            if (_bind$25.$tag === 1) {
              const _ok = _bind$25;
              _tmp$17 = _ok._0;
            } else {
              const _err$2 = _bind$25;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$18 = _tmp$17;
            if (_tmp$18.$tag === 1) {
              const _Some = _tmp$18;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$17;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$17 = _ok._0;
        } else {
          return _bind$24;
        }
        const _tmp$18 = _tmp$17;
        if (_tmp$18.$tag === 1) {
          const _Some = _tmp$18;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS4658State__2(_payload, bindings$3, v_source$3, v_file$3, v_encoded$3, v_setup$3, v_h$2, v_before$2, _$3, _bind$14, _bind$13, _err_cont$3, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS854(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._3;
        const v_h = _State_0._2;
        const bindings = _State_0._1;
        const _cont_param = _State_0._0;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_cont_param, false]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dispatches"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const v_h$2 = _State_1._3;
        const v_agent = _State_1._2;
        const bindings$2 = _State_1._1;
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "c"), "create", []);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$3 = v_agent.val;
        const _p$2 = "destination-workspace";
        const _p$3 = "replacement";
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_p$2, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "book_id", _1: _p$3 }], 1))]);
        let _tmp$4;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$4 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h$2, "setAgents", [_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$4])]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _arg$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "c"), "tryExample", []);
        let _tmp$5;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$5 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$5, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$10 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS854(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__0(_cont_param$2, bindings$2, v_h$2, _arg$2));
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
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$6;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$6 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$7 = _tmp$6;
        if (_tmp$7.$tag === 1) {
          const _Some = _tmp$7;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__0(_payload, bindings$2, v_h$2, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._5;
        const _cont$2 = _State_2._4;
        const v_h$3 = _State_2._3;
        const v_agent$2 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "c");
        const _p$4 = "destination-workspace";
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "chooseImportBook", [_p$4]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "c"), "useImportedCreator", []);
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
            const _bind$13 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS854(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__1(_cont_param$2, bindings$3, v_agent$2, v_h$3, _cont$2, _err_cont$2));
            let _tmp$10;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$10 = _ok._0;
            } else {
              const _err$2 = _bind$13;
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
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__1(_payload, bindings$3, v_agent$2, v_h$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._8;
        const _cont$3 = _State_3._7;
        const v_h$4 = _State_3._6;
        const v_encoded = _State_3._5;
        const v_file = _State_3._4;
        const v_agent$3 = _State_3._3;
        const v_source = _State_3._2;
        const bindings$4 = _State_3._1;
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_agent$3.val, []);
        let _tmp$12;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$12 = _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h$4, "setAgents", [_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$12])]);
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h$4, "c");
        const _tmp$14 = v_file.val;
        const _tmp$15 = v_encoded.val;
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_source.val, []);
        let _tmp$16;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$16 = _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$15, [_tmp$16]);
        let _tmp$17;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$17 = _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$14, [_tmp$17]);
        let _tmp$18;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$18 = _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$13, "importCreatorFile", [_tmp$18]);
        let _tmp$19;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$19 = _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$19, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$20 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS854(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__2(_cont_param$2, bindings$4, v_agent$3, v_h$4, _cont$3, _err_cont$3));
            let _tmp$20;
            if (_bind$20.$tag === 1) {
              const _ok = _bind$20;
              _tmp$20 = _ok._0;
            } else {
              const _err$2 = _bind$20;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$21 = _tmp$20;
            if (_tmp$21.$tag === 1) {
              const _Some = _tmp$21;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$20;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$20 = _ok._0;
        } else {
          return _bind$19;
        }
        const _tmp$21 = _tmp$20;
        if (_tmp$21.$tag === 1) {
          const _Some = _tmp$21;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__2(_payload, bindings$4, v_agent$3, v_h$4, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _$42$for_4 = _state$2;
        const _err_cont$4 = _$42$for_4._10;
        const _cont$4 = _$42$for_4._9;
        const _bind$20 = _$42$for_4._8;
        const _bind$21 = _$42$for_4._7;
        const v_h$5 = _$42$for_4._6;
        const v_encoded$2 = _$42$for_4._5;
        const v_file$2 = _$42$for_4._4;
        const v_agent$4 = _$42$for_4._3;
        const v_source$2 = _$42$for_4._2;
        const bindings$5 = _$42$for_4._1;
        const _ = _$42$for_4._0;
        if (_ < _bind$21) {
          const item_10468 = _bind$20[_];
          const _tmp$22 = v_agent$4.val;
          const _p$5 = "destination-workspace";
          const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$22, [_p$5, item_10468]);
          let _tmp$23;
          if (_bind$22.$tag === 1) {
            const _ok = _bind$22;
            _tmp$23 = _ok._0;
          } else {
            return _bind$22;
          }
          const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h$5, "setAgents", [_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$23])]);
          if (_bind$23.$tag === 1) {
            const _ok = _bind$23;
            _ok._0;
          } else {
            return _bind$23;
          }
          const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h$5, "c");
          const _tmp$25 = v_file$2.val;
          const _tmp$26 = v_encoded$2.val;
          const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_source$2.val, []);
          let _tmp$27;
          if (_bind$24.$tag === 1) {
            const _ok = _bind$24;
            _tmp$27 = _ok._0;
          } else {
            return _bind$24;
          }
          const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$26, [_tmp$27]);
          let _tmp$28;
          if (_bind$25.$tag === 1) {
            const _ok = _bind$25;
            _tmp$28 = _ok._0;
          } else {
            return _bind$25;
          }
          const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$25, [_tmp$28]);
          let _tmp$29;
          if (_bind$26.$tag === 1) {
            const _ok = _bind$26;
            _tmp$29 = _ok._0;
          } else {
            return _bind$26;
          }
          const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$24, "importCreatorFile", [_tmp$29]);
          let _tmp$30;
          if (_bind$27.$tag === 1) {
            const _ok = _bind$27;
            _tmp$30 = _ok._0;
          } else {
            return _bind$27;
          }
          const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$30, (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$29 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS854(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__6(_cont_param$2, bindings$5, v_source$2, v_agent$4, v_file$2, v_encoded$2, v_h$5, _, _bind$21, _bind$20, _cont$4, _err_cont$4));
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
                _cont$4(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$4(_err);
          }, _err_cont$4);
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
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__6(_payload, bindings$5, v_source$2, v_agent$4, v_file$2, v_encoded$2, v_h$5, _, _bind$21, _bind$20, _cont$4, _err_cont$4);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__3(undefined, bindings$5, v_source$2, v_agent$4, v_file$2, v_encoded$2, v_h$5, _cont$4, _err_cont$4);
          continue _L;
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _arg$3 = _State_5._12;
        const _err_cont$5 = _State_5._11;
        const _cont$5 = _State_5._10;
        const _bind$22 = _State_5._9;
        const _bind$23 = _State_5._8;
        const _$2 = _State_5._7;
        const v_h$6 = _State_5._6;
        const v_encoded$3 = _State_5._5;
        const v_file$3 = _State_5._4;
        const v_agent$5 = _State_5._3;
        const v_source$3 = _State_5._2;
        const bindings$6 = _State_5._1;
        const _cont_param$2 = _State_5._0;
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$3, "equal", [_cont_param$2, false]);
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _ok._0;
        } else {
          return _bind$24;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5249_2afor__4(_$2 + 1 | 0, bindings$6, v_source$3, v_agent$5, v_file$3, v_encoded$3, v_h$6, _bind$23, _bind$22, _cont$5, _err_cont$5);
        continue _L;
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._11;
        const _cont$6 = _State_6._10;
        const _bind$25 = _State_6._9;
        const _bind$26 = _State_6._8;
        const _$3 = _State_6._7;
        const v_h$7 = _State_6._6;
        const v_encoded$4 = _State_6._5;
        const v_file$4 = _State_6._4;
        const v_agent$6 = _State_6._3;
        const v_source$4 = _State_6._2;
        const bindings$7 = _State_6._1;
        const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$7, "assert");
        const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h$7, "c");
        const _p$5 = "destination-workspace";
        const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$23, "chooseImportBook", [_p$5]);
        let _tmp$24;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _tmp$24 = _ok._0;
        } else {
          return _bind$27;
        }
        const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$22, "equal", [_tmp$24, false]);
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _ok._0;
        } else {
          return _bind$28;
        }
        const _arg$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$7, "assert");
        const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$7, "c"), "useImportedCreator", []);
        let _tmp$25;
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _tmp$25 = _ok._0;
        } else {
          return _bind$29;
        }
        const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$25, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$31 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS854(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__5(_cont_param$3, bindings$7, v_source$4, v_agent$6, v_file$4, v_encoded$4, v_h$7, _$3, _bind$26, _bind$25, _cont$6, _err_cont$6, _arg$4));
            let _tmp$26;
            if (_bind$31.$tag === 1) {
              const _ok = _bind$31;
              _tmp$26 = _ok._0;
            } else {
              const _err$2 = _bind$31;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$27 = _tmp$26;
            if (_tmp$27.$tag === 1) {
              const _Some = _tmp$27;
              const _payload = _Some._0;
              _cont$6(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$6(_err);
        }, _err_cont$6);
        let _tmp$26;
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _tmp$26 = _ok._0;
        } else {
          return _bind$30;
        }
        const _tmp$27 = _tmp$26;
        if (_tmp$27.$tag === 1) {
          const _Some = _tmp$27;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__5(_payload, bindings$7, v_source$4, v_agent$6, v_file$4, v_encoded$4, v_h$7, _$3, _bind$26, _bind$25, _cont$6, _err_cont$6, _arg$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 7: {
        const _State_7 = _state$2;
        const _arg$5 = _State_7._9;
        const _err_cont$7 = _State_7._8;
        const _cont$7 = _State_7._7;
        const v_h$8 = _State_7._6;
        const v_encoded$5 = _State_7._5;
        const v_file$5 = _State_7._4;
        const v_agent$7 = _State_7._3;
        const v_source$5 = _State_7._2;
        const bindings$8 = _State_7._1;
        const _cont_param$3 = _State_7._0;
        const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$5, "equal", [_cont_param$3, false]);
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _ok._0;
        } else {
          return _bind$31;
        }
        const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "assert");
        const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$8, "c"), "state"), "portableImport"), "workspace");
        const _p$6 = "";
        const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$28, "equal", [_tmp$29, _p$6]);
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _ok._0;
        } else {
          return _bind$32;
        }
        const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "assert");
        const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$8, "c"), "state"), "draft"), "name");
        const _p$7 = "";
        const _bind$33 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$30, "equal", [_tmp$31, _p$7]);
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          _ok._0;
        } else {
          return _bind$33;
        }
        const _p$8 = "imposter";
        const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "book_id", _1: _p$8 }], 1));
        const _p$9 = "2";
        const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "version", _1: _p$9 }], 1));
        const _p$10 = "needs_attention";
        const _bind$34 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$32, _tmp$33, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: _p$10 }], 1)), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "capabilities", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) }], 1))]));
        const _bind$35 = _bind$34.len;
        const _bind$36 = _bind$34.buf;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5249_2afor__4(0, bindings$8, v_source$5, v_agent$7, v_file$5, v_encoded$5, v_h$8, _bind$35, _bind$36, _cont$7, _err_cont$7);
        continue _L;
      }
      case 8: {
        const _State_8 = _state$2;
        const _arg$6 = _State_8._9;
        const _err_cont$8 = _State_8._8;
        const _cont$8 = _State_8._7;
        const v_h$9 = _State_8._6;
        const v_encoded$6 = _State_8._5;
        const v_file$6 = _State_8._4;
        const v_agent$8 = _State_8._3;
        const v_source$6 = _State_8._2;
        const bindings$9 = _State_8._1;
        const _cont_param$4 = _State_8._0;
        const _bind$37 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$6, "equal", [_cont_param$4, false]);
        if (_bind$37.$tag === 1) {
          const _ok = _bind$37;
          _ok._0;
        } else {
          return _bind$37;
        }
        const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$9, "assert");
        const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h$9, "c");
        const _p$11 = "source-workspace";
        const _bind$38 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$35, "chooseImportBook", [_p$11]);
        let _tmp$36;
        if (_bind$38.$tag === 1) {
          const _ok = _bind$38;
          _tmp$36 = _ok._0;
        } else {
          return _bind$38;
        }
        const _bind$39 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$34, "equal", [_tmp$36, false]);
        if (_bind$39.$tag === 1) {
          const _ok = _bind$39;
          _ok._0;
        } else {
          return _bind$39;
        }
        const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$9, "assert");
        const _tmp$38 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h$9, "c");
        const _p$12 = "second-local-workspace";
        const _bind$40 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$38, "chooseImportBook", [_p$12]);
        let _tmp$39;
        if (_bind$40.$tag === 1) {
          const _ok = _bind$40;
          _tmp$39 = _ok._0;
        } else {
          return _bind$40;
        }
        const _bind$41 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$37, "equal", [_tmp$39, true]);
        if (_bind$41.$tag === 1) {
          const _ok = _bind$41;
          _ok._0;
        } else {
          return _bind$41;
        }
        const _bind$42 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_agent$8.val, []);
        let _tmp$40;
        if (_bind$42.$tag === 1) {
          const _ok = _bind$42;
          _tmp$40 = _ok._0;
        } else {
          return _bind$42;
        }
        const _tmp$41 = _tmp$40;
        const _tmp$42 = v_agent$8.val;
        const _p$13 = "second-local-workspace";
        const _p$14 = "2.0.0";
        const _bind$43 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$42, [_p$13, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "version", _1: _p$14 }], 1))]);
        let _tmp$43;
        if (_bind$43.$tag === 1) {
          const _ok = _bind$43;
          _tmp$43 = _ok._0;
        } else {
          return _bind$43;
        }
        const _bind$44 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h$9, "setAgents", [_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$41, _tmp$43])]);
        if (_bind$44.$tag === 1) {
          const _ok = _bind$44;
          _ok._0;
        } else {
          return _bind$44;
        }
        const _arg$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$9, "assert");
        const _bind$45 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$9, "c"), "useImportedCreator", []);
        let _tmp$44;
        if (_bind$45.$tag === 1) {
          const _ok = _bind$45;
          _tmp$44 = _ok._0;
        } else {
          return _bind$45;
        }
        const _bind$46 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$44, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$47 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS854(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__7(_cont_param$5, bindings$9, v_source$6, v_agent$8, v_file$6, v_encoded$6, v_h$9, _cont$8, _err_cont$8, _arg$7));
            let _tmp$45;
            if (_bind$47.$tag === 1) {
              const _ok = _bind$47;
              _tmp$45 = _ok._0;
            } else {
              const _err$2 = _bind$47;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$46 = _tmp$45;
            if (_tmp$46.$tag === 1) {
              const _Some = _tmp$46;
              const _payload = _Some._0;
              _cont$8(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$8(_err);
        }, _err_cont$8);
        let _tmp$45;
        if (_bind$46.$tag === 1) {
          const _ok = _bind$46;
          _tmp$45 = _ok._0;
        } else {
          return _bind$46;
        }
        const _tmp$46 = _tmp$45;
        if (_tmp$46.$tag === 1) {
          const _Some = _tmp$46;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__7(_payload, bindings$9, v_source$6, v_agent$8, v_file$6, v_encoded$6, v_h$9, _cont$8, _err_cont$8, _arg$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 9: {
        const _State_9 = _state$2;
        const _err_cont$9 = _State_9._8;
        const _cont$9 = _State_9._7;
        const v_h$10 = _State_9._6;
        const v_encoded$7 = _State_9._5;
        const v_file$7 = _State_9._4;
        const v_agent$9 = _State_9._3;
        const v_source$7 = _State_9._2;
        const bindings$10 = _State_9._1;
        const _tmp$47 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$10, "assert");
        const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$10, "c"), "state"), "portableImport"), "workspace");
        const _p$15 = "";
        const _bind$47 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$47, "equal", [_tmp$48, _p$15]);
        if (_bind$47.$tag === 1) {
          const _ok = _bind$47;
          _ok._0;
        } else {
          return _bind$47;
        }
        const _arg$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$10, "assert");
        const _bind$48 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$10, "c"), "useImportedCreator", []);
        let _tmp$49;
        if (_bind$48.$tag === 1) {
          const _ok = _bind$48;
          _tmp$49 = _ok._0;
        } else {
          return _bind$48;
        }
        const _bind$49 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$49, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$50 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS854(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__8(_cont_param$5, bindings$10, v_source$7, v_agent$9, v_file$7, v_encoded$7, v_h$10, _cont$9, _err_cont$9, _arg$8));
            let _tmp$50;
            if (_bind$50.$tag === 1) {
              const _ok = _bind$50;
              _tmp$50 = _ok._0;
            } else {
              const _err$2 = _bind$50;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$51 = _tmp$50;
            if (_tmp$51.$tag === 1) {
              const _Some = _tmp$51;
              const _payload = _Some._0;
              _cont$9(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$9(_err);
        }, _err_cont$9);
        let _tmp$50;
        if (_bind$49.$tag === 1) {
          const _ok = _bind$49;
          _tmp$50 = _ok._0;
        } else {
          return _bind$49;
        }
        const _tmp$51 = _tmp$50;
        if (_tmp$51.$tag === 1) {
          const _Some = _tmp$51;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__8(_payload, bindings$10, v_source$7, v_agent$9, v_file$7, v_encoded$7, v_h$10, _cont$9, _err_cont$9, _arg$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_10 = _state$2;
        const _err_cont$10 = _State_10._8;
        const _cont$10 = _State_10._7;
        const v_h$11 = _State_10._6;
        const v_encoded$8 = _State_10._5;
        const v_file$8 = _State_10._4;
        const v_agent$10 = _State_10._3;
        const v_source$8 = _State_10._2;
        const bindings$11 = _State_10._1;
        const _tmp$52 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h$11, "c");
        const _tmp$53 = v_file$8.val;
        const _tmp$54 = v_encoded$8.val;
        const _bind$50 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_source$8.val, []);
        let _tmp$55;
        if (_bind$50.$tag === 1) {
          const _ok = _bind$50;
          _tmp$55 = _ok._0;
        } else {
          return _bind$50;
        }
        const _bind$51 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$54, [_tmp$55]);
        let _tmp$56;
        if (_bind$51.$tag === 1) {
          const _ok = _bind$51;
          _tmp$56 = _ok._0;
        } else {
          return _bind$51;
        }
        const _bind$52 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$53, [_tmp$56]);
        let _tmp$57;
        if (_bind$52.$tag === 1) {
          const _ok = _bind$52;
          _tmp$57 = _ok._0;
        } else {
          return _bind$52;
        }
        const _bind$53 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$52, "importCreatorFile", [_tmp$57]);
        let _tmp$58;
        if (_bind$53.$tag === 1) {
          const _ok = _bind$53;
          _tmp$58 = _ok._0;
        } else {
          return _bind$53;
        }
        const _bind$54 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$58, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$55 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS854(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__9(_cont_param$5, bindings$11, v_source$8, v_agent$10, v_file$8, v_encoded$8, v_h$11, _cont$10, _err_cont$10));
            let _tmp$59;
            if (_bind$55.$tag === 1) {
              const _ok = _bind$55;
              _tmp$59 = _ok._0;
            } else {
              const _err$2 = _bind$55;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$60 = _tmp$59;
            if (_tmp$60.$tag === 1) {
              const _Some = _tmp$60;
              const _payload = _Some._0;
              _cont$10(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$10(_err);
        }, _err_cont$10);
        let _tmp$59;
        if (_bind$54.$tag === 1) {
          const _ok = _bind$54;
          _tmp$59 = _ok._0;
        } else {
          return _bind$54;
        }
        const _tmp$60 = _tmp$59;
        if (_tmp$60.$tag === 1) {
          const _Some = _tmp$60;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5248State__9(_payload, bindings$11, v_source$8, v_agent$10, v_file$8, v_encoded$8, v_h$11, _cont$10, _err_cont$10);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS855(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._3;
        const v_h = _State_0._2;
        const bindings = _State_0._1;
        const _cont_param = _State_0._0;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_cont_param, false]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "status");
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$2 = "48,000";
        const _p$3 = "";
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "match", [_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$2, _p$3])]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "writes"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dispatches"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._8;
        const _cont = _State_1._7;
        const v_read = _State_1._6;
        const v_h$2 = _State_1._5;
        const v_encoded = _State_1._4;
        const v_file = _State_1._3;
        const v_source = _State_1._2;
        const bindings$2 = _State_1._1;
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "equal", [v_read.val, false]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$6 = v_source.val;
        const _p$4 = "large";
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$6, [_p$4]);
        let v_large;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          v_large = _ok._0;
        } else {
          return _bind$8;
        }
        const _p$5 = "x";
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_p$5, "repeat", [8000]);
        let _tmp$7;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$7 = _ok._0;
        } else {
          return _bind$9;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_large, "purpose", _tmp$7);
        const _p$6 = "y";
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_p$6, "repeat", [8000]);
        let _tmp$8;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$8 = _ok._0;
        } else {
          return _bind$10;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_large, "example", _tmp$8);
        const _p$7 = "moondesk.specialist-composition.v1";
        const _tmp$9 = { _0: "contract", _1: _p$7 };
        const _p$8 = "a";
        const _p$9 = "b";
        const _p$10 = "c";
        const _p$11 = "d";
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$8, _p$9, _p$10, _p$11]);
        const _p$12 = (v_id) => {
          const object_12010 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_12010, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_source.val, [v_id])]);
          const _p$13 = "z";
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_12010, "purpose", _M0FP36vectie14moondesk_2dweb6bridge4call(_p$13, "repeat", [8000]));
          const _p$14 = "t";
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_12010, "example", _M0FP36vectie14moondesk_2dweb6bridge4call(_p$14, "repeat", [8000]));
          const _tmp$11 = { _0: "source", _1: object_12010 };
          const _p$15 = "pass it";
          return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$11, { _0: "handoff", _1: _p$15 }], 2));
        };
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "map", [_p$12]);
        let _tmp$11;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$11 = _ok._0;
        } else {
          return _bind$11;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_large, "composition", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$9, { _0: "stages", _1: _tmp$11 }], 2)));
        const _arg$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "c");
        const _tmp$13 = v_file.val;
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_encoded.val, [v_large]);
        let _tmp$14;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$14 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$13, [_tmp$14]);
        let _tmp$15;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$15 = _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$12, "importCreatorFile", [_tmp$15]);
        let _tmp$16;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$16 = _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$16, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$16 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS855(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7058State__0(_cont_param$2, bindings$2, v_h$2, _arg$2));
            let _tmp$17;
            if (_bind$16.$tag === 1) {
              const _ok = _bind$16;
              _tmp$17 = _ok._0;
            } else {
              const _err$2 = _bind$16;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$18 = _tmp$17;
            if (_tmp$18.$tag === 1) {
              const _Some = _tmp$18;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$17;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$17 = _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$18 = _tmp$17;
        if (_tmp$18.$tag === 1) {
          const _Some = _tmp$18;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7058State__0(_payload, bindings$2, v_h$2, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _$42$for_2 = _state$2;
        const _err_cont$2 = _$42$for_2._10;
        const _cont$2 = _$42$for_2._9;
        const _bind$16 = _$42$for_2._8;
        const _bind$17 = _$42$for_2._7;
        const v_read$2 = _$42$for_2._6;
        const v_h$3 = _$42$for_2._5;
        const v_encoded$2 = _$42$for_2._4;
        const v_file$2 = _$42$for_2._3;
        const v_source$2 = _$42$for_2._2;
        const bindings$3 = _$42$for_2._1;
        const _ = _$42$for_2._0;
        if (_ < _bind$17) {
          const item_11583 = _bind$16[_];
          const _arg$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
          const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "c"), "importCreatorFile", [item_11583]);
          let _tmp$19;
          if (_bind$18.$tag === 1) {
            const _ok = _bind$18;
            _tmp$19 = _ok._0;
          } else {
            return _bind$18;
          }
          const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$19, (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$20 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS855(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7058State__3(_cont_param$2, bindings$3, v_source$2, v_file$2, v_encoded$2, v_h$3, v_read$2, _, _bind$17, _bind$16, _cont$2, _err_cont$2, _arg$3));
              let _tmp$20;
              if (_bind$20.$tag === 1) {
                const _ok = _bind$20;
                _tmp$20 = _ok._0;
              } else {
                const _err$2 = _bind$20;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$21 = _tmp$20;
              if (_tmp$21.$tag === 1) {
                const _Some = _tmp$21;
                const _payload = _Some._0;
                _cont$2(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$2(_err);
          }, _err_cont$2);
          let _tmp$20;
          if (_bind$19.$tag === 1) {
            const _ok = _bind$19;
            _tmp$20 = _ok._0;
          } else {
            return _bind$19;
          }
          const _tmp$21 = _tmp$20;
          if (_tmp$21.$tag === 1) {
            const _Some = _tmp$21;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7058State__3(_payload, bindings$3, v_source$2, v_file$2, v_encoded$2, v_h$3, v_read$2, _, _bind$17, _bind$16, _cont$2, _err_cont$2, _arg$3);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7058State__1(undefined, bindings$3, v_source$2, v_file$2, v_encoded$2, v_h$3, v_read$2, _cont$2, _err_cont$2);
          continue _L;
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _arg$3 = _State_3._12;
        const _err_cont$3 = _State_3._11;
        const _cont$3 = _State_3._10;
        const _bind$18 = _State_3._9;
        const _bind$19 = _State_3._8;
        const _$2 = _State_3._7;
        const v_read$3 = _State_3._6;
        const v_h$4 = _State_3._5;
        const v_encoded$3 = _State_3._4;
        const v_file$3 = _State_3._3;
        const v_source$3 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _cont_param$2 = _State_3._0;
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$3, "equal", [_cont_param$2, false]);
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _ok._0;
        } else {
          return _bind$20;
        }
        const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$4, "c"), "state"), "draft"), "name");
        const _p$13 = "Keep";
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$19, "equal", [_tmp$20, _p$13]);
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$4, "c"), "state"), "importLoading"), false]);
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _ok._0;
        } else {
          return _bind$22;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7059_2afor__2(_$2 + 1 | 0, bindings$4, v_source$3, v_file$3, v_encoded$3, v_h$4, v_read$3, _bind$19, _bind$18, _cont$3, _err_cont$3);
        continue _L;
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._7;
        const _cont$4 = _State_4._6;
        const v_h$5 = _State_4._5;
        const v_encoded$4 = _State_4._4;
        const v_file$4 = _State_4._3;
        const v_source$4 = _State_4._2;
        const bindings$5 = _State_4._1;
        const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h$5, "c");
        const _p$14 = "name";
        const _p$15 = "Keep";
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$21, "edit", [_p$14, _p$15]);
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _ok._0;
        } else {
          return _bind$23;
        }
        const v_read$4 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
        const _tmp$22 = v_file$4.val;
        const _p$16 = "{oops";
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$22, [_p$16]);
        let _tmp$23;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$23 = _ok._0;
        } else {
          return _bind$24;
        }
        const _tmp$24 = _tmp$23;
        const _tmp$25 = v_file$4.val;
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Uint8Array"), [_M0FP36vectie14moondesk_2dweb6bridge4list([255])]);
        let _tmp$26;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _tmp$26 = _ok._0;
        } else {
          return _bind$25;
        }
        const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$25, [_tmp$26]);
        let _tmp$27;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _tmp$27 = _ok._0;
        } else {
          return _bind$26;
        }
        const _tmp$28 = _tmp$27;
        const _tmp$29 = { _0: "size", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "portableByteLimit"), 1) };
        const _p$17 = () => {
          v_read$4.val = true;
          v_read$4.val;
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$29, { _0: "arrayBuffer", _1: _p$17 }], 2));
        const _tmp$31 = { _0: "size", _1: 1 };
        const _p$18 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$5, _err_cont$5) => {
          const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Uint8Array"), [_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "portableByteLimit"), 1)]);
          let _tmp$32;
          if (_bind$27.$tag === 1) {
            const _ok = _bind$27;
            _tmp$32 = _ok._0;
          } else {
            return _bind$27;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$32, "buffer")));
        });
        const v_cases = _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$24, _tmp$28, _tmp$30, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$31, { _0: "arrayBuffer", _1: _p$18 }], 2))]);
        const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_cases);
        const _bind$28 = _bind$27.len;
        const _bind$29 = _bind$27.buf;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7059_2afor__2(0, bindings$5, v_source$4, v_file$4, v_encoded$4, v_h$5, v_read$4, _bind$28, _bind$29, _cont$4, _err_cont$4);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS856(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_old_draft = _State_0._3;
        const v_h = _State_0._2;
        const bindings = _State_0._1;
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "portableImport"), "creator"), "id");
        const _p$2 = "newer";
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$4, _p$2]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "draft"), v_old_draft]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "cancelCreatorImport", []);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "draft"), v_old_draft]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _arg = _State_1._7;
        const _err_cont = _State_1._6;
        const _cont = _State_1._5;
        const v_older = _State_1._4;
        const v_old_draft$2 = _State_1._3;
        const v_h$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        const _cont_param = _State_1._0;
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_arg, [_cont_param]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(v_older, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$9 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS856(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__0(_cont_param$2, bindings$2, v_h$2, v_old_draft$2));
            let _tmp$5;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$9;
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
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$5 = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__0(_payload, bindings$2, v_h$2, v_old_draft$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._10;
        const _cont$2 = _State_2._9;
        const v_older$2 = _State_2._8;
        const v_old_draft$3 = _State_2._7;
        const v_h$3 = _State_2._6;
        const v_release = _State_2._5;
        const v_encoded = _State_2._4;
        const v_file = _State_2._3;
        const v_source = _State_2._2;
        const bindings$3 = _State_2._1;
        const _arg$2 = v_release.val;
        const _tmp$7 = v_file.val;
        const _tmp$8 = v_encoded.val;
        const _tmp$9 = v_source.val;
        const _p$3 = "older";
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$9, [_p$3]);
        let _tmp$10;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$10 = _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$8, [_tmp$10]);
        let _tmp$11;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$11 = _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$7, [_tmp$11]);
        let _tmp$12;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$12 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$12, "arrayBuffer", []);
        let _tmp$13;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$13 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$13, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$14 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS856(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__1(_cont_param$2, bindings$3, v_h$3, v_old_draft$3, v_older$2, _cont$2, _err_cont$2, _arg$2));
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
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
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
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__1(_payload, bindings$3, v_h$3, v_old_draft$3, v_older$2, _cont$2, _err_cont$2, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._10;
        const _cont$3 = _State_3._9;
        const v_old_draft$4 = _State_3._8;
        const v_h$4 = _State_3._7;
        const v_release$2 = _State_3._6;
        const v_clone = _State_3._5;
        const v_encoded$2 = _State_3._4;
        const v_file$2 = _State_3._3;
        const v_source$2 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$4, "c"), "state");
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_clone, [v_old_draft$4]);
        let _tmp$17;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$17 = _ok._0;
        } else {
          return _bind$14;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$16, "draft", _tmp$17);
        v_release$2.val = _M0FP36vectie14moondesk_2dweb6bridge7missing;
        const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h$4, "c");
        const _tmp$19 = { _0: "size", _1: 1 };
        const _p$4 = () => {
          const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
          const _p$5 = (v_resolve) => {
            v_release$2.val = v_resolve;
            v_release$2.val;
            return _M0FP36vectie14moondesk_2dweb6bridge7missing;
          };
          return _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$20, [_p$5]);
        };
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$18, "importCreatorFile", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$19, { _0: "arrayBuffer", _1: _p$4 }], 2))]);
        let v_older$3;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          v_older$3 = _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h$4, "c");
        const _tmp$21 = v_file$2.val;
        const _tmp$22 = v_encoded$2.val;
        const _tmp$23 = v_source$2.val;
        const _p$5 = "newer";
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$23, [_p$5]);
        let _tmp$24;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$24 = _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$22, [_tmp$24]);
        let _tmp$25;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$25 = _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$21, [_tmp$25]);
        let _tmp$26;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$26 = _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$20, "importCreatorFile", [_tmp$26]);
        let _tmp$27;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$27 = _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$27, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$21 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS856(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__2(_cont_param$2, bindings$4, v_source$2, v_file$2, v_encoded$2, v_release$2, v_h$4, v_old_draft$4, v_older$3, _cont$3, _err_cont$3));
            let _tmp$28;
            if (_bind$21.$tag === 1) {
              const _ok = _bind$21;
              _tmp$28 = _ok._0;
            } else {
              const _err$2 = _bind$21;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$29 = _tmp$28;
            if (_tmp$29.$tag === 1) {
              const _Some = _tmp$29;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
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
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__2(_payload, bindings$4, v_source$2, v_file$2, v_encoded$2, v_release$2, v_h$4, v_old_draft$4, v_older$3, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _$42$for_4 = _state$2;
        const _err_cont$4 = _$42$for_4._12;
        const _cont$4 = _$42$for_4._11;
        const _bind$21 = _$42$for_4._10;
        const _bind$22 = _$42$for_4._9;
        const v_old_draft$5 = _$42$for_4._8;
        const v_h$5 = _$42$for_4._7;
        const v_release$3 = _$42$for_4._6;
        const v_clone$2 = _$42$for_4._5;
        const v_encoded$3 = _$42$for_4._4;
        const v_file$3 = _$42$for_4._3;
        const v_source$3 = _$42$for_4._2;
        const bindings$5 = _$42$for_4._1;
        const _ = _$42$for_4._0;
        if (_ < _bind$22) {
          const item_12535 = _bind$21[_];
          const v_release$4 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
          const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h$5, "c");
          const _tmp$31 = { _0: "size", _1: 5 };
          const _p$6 = () => {
            const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
            const _p$7 = (v_resolve) => {
              v_release$4.val = v_resolve;
              v_release$4.val;
              return _M0FP36vectie14moondesk_2dweb6bridge7missing;
            };
            return _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$32, [_p$7]);
          };
          const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$30, "importCreatorFile", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$31, { _0: "arrayBuffer", _1: _p$6 }], 2))]);
          let v_pending;
          if (_bind$23.$tag === 1) {
            const _ok = _bind$23;
            v_pending = _ok._0;
          } else {
            return _bind$23;
          }
          const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(item_12535, []);
          if (_bind$24.$tag === 1) {
            const _ok = _bind$24;
            _ok._0;
          } else {
            return _bind$24;
          }
          const _arg$3 = v_release$4.val;
          const _tmp$32 = v_file$3.val;
          const _tmp$33 = v_encoded$3.val;
          const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_source$3.val, []);
          let _tmp$34;
          if (_bind$25.$tag === 1) {
            const _ok = _bind$25;
            _tmp$34 = _ok._0;
          } else {
            return _bind$25;
          }
          const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$33, [_tmp$34]);
          let _tmp$35;
          if (_bind$26.$tag === 1) {
            const _ok = _bind$26;
            _tmp$35 = _ok._0;
          } else {
            return _bind$26;
          }
          const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$32, [_tmp$35]);
          let _tmp$36;
          if (_bind$27.$tag === 1) {
            const _ok = _bind$27;
            _tmp$36 = _ok._0;
          } else {
            return _bind$27;
          }
          const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$36, "arrayBuffer", []);
          let _tmp$37;
          if (_bind$28.$tag === 1) {
            const _ok = _bind$28;
            _tmp$37 = _ok._0;
          } else {
            return _bind$28;
          }
          const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$37, (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$30 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS856(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__8(_cont_param$2, bindings$5, v_source$3, v_file$3, v_encoded$3, v_clone$2, v_release$3, v_h$5, v_old_draft$5, v_pending, _, _bind$22, _bind$21, _cont$4, _err_cont$4, _arg$3));
              let _tmp$38;
              if (_bind$30.$tag === 1) {
                const _ok = _bind$30;
                _tmp$38 = _ok._0;
              } else {
                const _err$2 = _bind$30;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$39 = _tmp$38;
              if (_tmp$39.$tag === 1) {
                const _Some = _tmp$39;
                const _payload = _Some._0;
                _cont$4(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$4(_err);
          }, _err_cont$4);
          let _tmp$38;
          if (_bind$29.$tag === 1) {
            const _ok = _bind$29;
            _tmp$38 = _ok._0;
          } else {
            return _bind$29;
          }
          const _tmp$39 = _tmp$38;
          if (_tmp$39.$tag === 1) {
            const _Some = _tmp$39;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__8(_payload, bindings$5, v_source$3, v_file$3, v_encoded$3, v_clone$2, v_release$3, v_h$5, v_old_draft$5, v_pending, _, _bind$22, _bind$21, _cont$4, _err_cont$4, _arg$3);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__3(undefined, bindings$5, v_source$3, v_file$3, v_encoded$3, v_clone$2, v_release$3, v_h$5, v_old_draft$5, _cont$4, _err_cont$4);
          continue _L;
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._13;
        const _cont$5 = _State_5._12;
        const _bind$23 = _State_5._11;
        const _bind$24 = _State_5._10;
        const _$2 = _State_5._9;
        const v_old_draft$6 = _State_5._8;
        const v_h$6 = _State_5._7;
        const v_release$4 = _State_5._6;
        const v_clone$3 = _State_5._5;
        const v_encoded$4 = _State_5._4;
        const v_file$4 = _State_5._3;
        const v_source$4 = _State_5._2;
        const bindings$6 = _State_5._1;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7879_2afor__4(_$2 + 1 | 0, bindings$6, v_source$4, v_file$4, v_encoded$4, v_clone$3, v_release$4, v_h$6, v_old_draft$6, _bind$24, _bind$23, _cont$5, _err_cont$5);
        continue _L;
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._13;
        const _cont$6 = _State_6._12;
        const _bind$25 = _State_6._11;
        const _bind$26 = _State_6._10;
        const _$3 = _State_6._9;
        const v_old_draft$7 = _State_6._8;
        const v_h$7 = _State_6._7;
        const v_release$5 = _State_6._6;
        const v_clone$4 = _State_6._5;
        const v_encoded$5 = _State_6._4;
        const v_file$5 = _State_6._3;
        const v_source$5 = _State_6._2;
        const bindings$7 = _State_6._1;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__5(undefined, bindings$7, v_source$5, v_file$5, v_encoded$5, v_clone$4, v_release$5, v_h$7, v_old_draft$7, _$3, _bind$26, _bind$25, _cont$6, _err_cont$6);
        continue _L;
      }
      case 7: {
        const _State_7 = _state$2;
        const _arg$3 = _State_7._14;
        const _err_cont$7 = _State_7._13;
        const _cont$7 = _State_7._12;
        const _bind$27 = _State_7._11;
        const _bind$28 = _State_7._10;
        const _$4 = _State_7._9;
        const v_old_draft$8 = _State_7._8;
        const v_h$8 = _State_7._7;
        const v_release$6 = _State_7._6;
        const v_clone$5 = _State_7._5;
        const v_encoded$6 = _State_7._4;
        const v_file$6 = _State_7._3;
        const v_source$6 = _State_7._2;
        const bindings$8 = _State_7._1;
        const _cont_param$2 = _State_7._0;
        const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$3, "equal", [_cont_param$2, false]);
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _ok._0;
        } else {
          return _bind$29;
        }
        const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$8, "c"), "state"), "portableImport"), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _ok._0;
        } else {
          return _bind$30;
        }
        const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$8, "c"), "state"), "importLoading"), false]);
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _ok._0;
        } else {
          return _bind$31;
        }
        const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$8, "c"), "state"), "open"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$6)) {
          const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$8, "c"), "open", []);
          let _tmp$30;
          if (_bind$32.$tag === 1) {
            const _ok = _bind$32;
            _tmp$30 = _ok._0;
          } else {
            return _bind$32;
          }
          const _bind$33 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$30, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$34 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS856(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__6(_cont_param$3, bindings$8, v_source$6, v_file$6, v_encoded$6, v_clone$5, v_release$6, v_h$8, v_old_draft$8, _$4, _bind$28, _bind$27, _cont$7, _err_cont$7));
              let _tmp$31;
              if (_bind$34.$tag === 1) {
                const _ok = _bind$34;
                _tmp$31 = _ok._0;
              } else {
                const _err$2 = _bind$34;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$32 = _tmp$31;
              if (_tmp$32.$tag === 1) {
                const _Some = _tmp$32;
                const _payload = _Some._0;
                _cont$7(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$7(_err);
          }, _err_cont$7);
          let _tmp$31;
          if (_bind$33.$tag === 1) {
            const _ok = _bind$33;
            _tmp$31 = _ok._0;
          } else {
            return _bind$33;
          }
          const _tmp$32 = _tmp$31;
          if (_tmp$32.$tag === 1) {
            const _Some = _tmp$32;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__6(_payload, bindings$8, v_source$6, v_file$6, v_encoded$6, v_clone$5, v_release$6, v_h$8, v_old_draft$8, _$4, _bind$28, _bind$27, _cont$7, _err_cont$7);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__5(undefined, bindings$8, v_source$6, v_file$6, v_encoded$6, v_clone$5, v_release$6, v_h$8, v_old_draft$8, _$4, _bind$28, _bind$27, _cont$7, _err_cont$7);
          continue _L;
        }
      }
      case 8: {
        const _State_8 = _state$2;
        const _arg$4 = _State_8._15;
        const _err_cont$8 = _State_8._14;
        const _cont$8 = _State_8._13;
        const _bind$32 = _State_8._12;
        const _bind$33 = _State_8._11;
        const _$5 = _State_8._10;
        const v_pending = _State_8._9;
        const v_old_draft$9 = _State_8._8;
        const v_h$9 = _State_8._7;
        const v_release$7 = _State_8._6;
        const v_clone$6 = _State_8._5;
        const v_encoded$7 = _State_8._4;
        const v_file$7 = _State_8._3;
        const v_source$7 = _State_8._2;
        const bindings$9 = _State_8._1;
        const _cont_param$3 = _State_8._0;
        const _bind$34 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_arg$4, [_cont_param$3]);
        if (_bind$34.$tag === 1) {
          const _ok = _bind$34;
          _ok._0;
        } else {
          return _bind$34;
        }
        const _arg$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$9, "assert");
        const _bind$35 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(v_pending, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$36 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS856(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__7(_cont_param$4, bindings$9, v_source$7, v_file$7, v_encoded$7, v_clone$6, v_release$7, v_h$9, v_old_draft$9, _$5, _bind$33, _bind$32, _cont$8, _err_cont$8, _arg$5));
            let _tmp$30;
            if (_bind$36.$tag === 1) {
              const _ok = _bind$36;
              _tmp$30 = _ok._0;
            } else {
              const _err$2 = _bind$36;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$31 = _tmp$30;
            if (_tmp$31.$tag === 1) {
              const _Some = _tmp$31;
              const _payload = _Some._0;
              _cont$8(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$8(_err);
        }, _err_cont$8);
        let _tmp$30;
        if (_bind$35.$tag === 1) {
          const _ok = _bind$35;
          _tmp$30 = _ok._0;
        } else {
          return _bind$35;
        }
        const _tmp$31 = _tmp$30;
        if (_tmp$31.$tag === 1) {
          const _Some = _tmp$31;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__7(_payload, bindings$9, v_source$7, v_file$7, v_encoded$7, v_clone$6, v_release$7, v_h$9, v_old_draft$9, _$5, _bind$33, _bind$32, _cont$8, _err_cont$8, _arg$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_9 = _state$2;
        const _err_cont$9 = _State_9._9;
        const _cont$9 = _State_9._8;
        const v_h$10 = _State_9._7;
        const v_release$8 = _State_9._6;
        const v_clone$7 = _State_9._5;
        const v_encoded$8 = _State_9._4;
        const v_file$8 = _State_9._3;
        const v_source$8 = _State_9._2;
        const bindings$10 = _State_9._1;
        const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h$10, "c");
        const _p$7 = "purpose";
        const _p$8 = "Keep draft";
        const _bind$36 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$32, "edit", [_p$7, _p$8]);
        if (_bind$36.$tag === 1) {
          const _ok = _bind$36;
          _ok._0;
        } else {
          return _bind$36;
        }
        const _bind$37 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_clone$7, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$10, "c"), "state"), "draft")]);
        let v_old_draft$10;
        if (_bind$37.$tag === 1) {
          const _ok = _bind$37;
          v_old_draft$10 = _ok._0;
        } else {
          return _bind$37;
        }
        const _p$9 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$10, "c"), "cancelCreatorImport", []);
        const _p$10 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$10, "c"), "close", []);
        const _p$11 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$10, "c"), "newDraft", []);
        const _bind$38 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$9, _p$10, _p$11]));
        const _bind$39 = _bind$38.len;
        const _bind$40 = _bind$38.buf;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7879_2afor__4(0, bindings$10, v_source$8, v_file$8, v_encoded$8, v_clone$7, v_release$8, v_h$10, v_old_draft$10, _bind$39, _bind$40, _cont$9, _err_cont$9);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS857(_cont, _state) {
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
        const v_review = _$42$for_1._5;
        const v_setup = _$42$for_1._4;
        const v_response = _$42$for_1._3;
        const v_agent = _$42$for_1._2;
        const bindings = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$4) {
          const item_13636 = _bind$3[_];
          const v_delayed = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
          const v_release = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
          const _tmp$3 = v_setup.val;
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
          const _p$2 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_delayed.val)) {
              const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
              const _p$3 = (v_resolve) => {
                v_release.val = v_resolve;
                v_release.val;
                return _M0FP36vectie14moondesk_2dweb6bridge7missing;
              };
              const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$5, [_p$3]);
              let _tmp$6;
              if (_bind$5.$tag === 1) {
                const _ok = _bind$5;
                _tmp$6 = _ok._0;
              } else {
                return _bind$5;
              }
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$6));
            } else {
              const _tmp$5 = v_response.val;
              const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_agent.val, []);
              let _tmp$6;
              if (_bind$5.$tag === 1) {
                const _ok = _bind$5;
                _tmp$6 = _ok._0;
              } else {
                return _bind$5;
              }
              const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$5, [_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$6])]);
              let _tmp$7;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _tmp$7 = _ok._0;
              } else {
                return _bind$6;
              }
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$7));
            }
          });
          const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fetch", _1: _p$2 }], 1))]);
          let v_h;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            v_h = _ok._0;
          } else {
            return _bind$5;
          }
          const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_review.val, [v_h]);
          let _tmp$5;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$5 = _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$5, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$8 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS857(_cont, new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS9698State__4(_cont_param, bindings, v_agent, v_response, v_setup, v_review, item_13636, v_delayed, v_release, v_h, _, _bind$4, _bind$3, _cont, _err_cont));
              let _tmp$6;
              if (_bind$8.$tag === 1) {
                const _ok = _bind$8;
                _tmp$6 = _ok._0;
              } else {
                const _err$2 = _bind$8;
                _err = _err$2._0;
                break _L$2;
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
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS9698State__4(_payload, bindings, v_agent, v_response, v_setup, v_review, item_13636, v_delayed, v_release, v_h, _, _bind$4, _bind$3, _cont, _err_cont);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS9698State__0(undefined);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _arg = _State_2._12;
        const _err_cont$2 = _State_2._11;
        const _bind$5 = _State_2._10;
        const _bind$6 = _State_2._9;
        const _$2 = _State_2._8;
        const v_h = _State_2._7;
        const v_interrupt = _State_2._6;
        const v_review$2 = _State_2._5;
        const v_setup$2 = _State_2._4;
        const v_response$2 = _State_2._3;
        const v_agent$2 = _State_2._2;
        const bindings$2 = _State_2._1;
        const _cont_param = _State_2._0;
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_cont_param, false]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "created"), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "importLoading"), false]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "draft"), "imported_from"), _M0FP36vectie14moondesk_2dweb6bridge7missing]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _p$2 = "edit";
        const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_interrupt, _p$2);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$3)) {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "draft"), "purpose");
          const _p$4 = "Newer edit";
          const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$4, _p$4]);
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _ok._0;
          } else {
            return _bind$11;
          }
          const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
          const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "status");
          const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$5 = "draft changed";
          const _p$6 = "";
          const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "match", [_tmp$6, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$7, [_p$5, _p$6])]);
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _ok._0;
          } else {
            return _bind$12;
          }
        }
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "writes"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dispatches"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS9699_2afor__1(_$2 + 1 | 0, bindings$2, v_agent$2, v_response$2, v_setup$2, v_review$2, _bind$6, _bind$5, _err_cont$2);
        continue _L;
      }
      case 3: {
        const _State_3 = _state$2;
        const _arg$2 = _State_3._15;
        const _err_cont$3 = _State_3._14;
        const _cont$2 = _State_3._13;
        const _bind$13 = _State_3._12;
        const _bind$14 = _State_3._11;
        const _$3 = _State_3._10;
        const v_pending = _State_3._9;
        const v_h$2 = _State_3._8;
        const v_release = _State_3._7;
        const v_interrupt$2 = _State_3._6;
        const v_review$3 = _State_3._5;
        const v_setup$3 = _State_3._4;
        const v_response$3 = _State_3._3;
        const v_agent$3 = _State_3._2;
        const bindings$3 = _State_3._1;
        const _cont_param$2 = _State_3._0;
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$2, "equal", [_cont_param$2, false]);
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        const _p$4 = "close";
        const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_interrupt$2, _p$4);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
          const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "c"), "close", []);
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _ok._0;
          } else {
            return _bind$16;
          }
        }
        const _p$6 = "cancel";
        const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_interrupt$2, _p$6);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
          const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "c"), "cancelCreatorImport", []);
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _ok._0;
          } else {
            return _bind$16;
          }
        }
        const _p$8 = "new";
        const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_interrupt$2, _p$8);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$9)) {
          const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "c"), "newDraft", []);
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _ok._0;
          } else {
            return _bind$16;
          }
        }
        const _p$10 = "edit";
        const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_interrupt$2, _p$10);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$11)) {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "c");
          const _p$12 = "purpose";
          const _p$13 = "Newer edit";
          const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "edit", [_p$12, _p$13]);
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _ok._0;
          } else {
            return _bind$16;
          }
        }
        const _tmp$3 = v_release.val;
        const _tmp$4 = v_response$3.val;
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_agent$3.val, []);
        let _tmp$5;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$5 = _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$4, [_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$5])]);
        let _tmp$6;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$6 = _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_tmp$6]);
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _ok._0;
        } else {
          return _bind$18;
        }
        const _arg$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(v_pending, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$20 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS857(_cont, new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS9698State__2(_cont_param$3, bindings$3, v_agent$3, v_response$3, v_setup$3, v_review$3, v_interrupt$2, v_h$2, _$3, _bind$14, _bind$13, _err_cont$3, _arg$3));
            let _tmp$7;
            if (_bind$20.$tag === 1) {
              const _ok = _bind$20;
              _tmp$7 = _ok._0;
            } else {
              const _err$2 = _bind$20;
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
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$7;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$7 = _ok._0;
        } else {
          return _bind$19;
        }
        const _tmp$8 = _tmp$7;
        if (_tmp$8.$tag === 1) {
          const _Some = _tmp$8;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS9698State__2(_payload, bindings$3, v_agent$3, v_response$3, v_setup$3, v_review$3, v_interrupt$2, v_h$2, _$3, _bind$14, _bind$13, _err_cont$3, _arg$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._14;
        const _cont$3 = _State_4._13;
        const _bind$20 = _State_4._12;
        const _bind$21 = _State_4._11;
        const _$4 = _State_4._10;
        const v_h$3 = _State_4._9;
        const v_release$2 = _State_4._8;
        const v_delayed = _State_4._7;
        const v_interrupt$3 = _State_4._6;
        const v_review$4 = _State_4._5;
        const v_setup$4 = _State_4._4;
        const v_response$4 = _State_4._3;
        const v_agent$4 = _State_4._2;
        const bindings$4 = _State_4._1;
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "c");
        const _p$12 = "purpose";
        const _p$13 = "Existing draft";
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "edit", [_p$12, _p$13]);
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _ok._0;
        } else {
          return _bind$22;
        }
        v_delayed.val = true;
        v_delayed.val;
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "c"), "useImportedCreator", []);
        let v_pending$2;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          v_pending$2 = _ok._0;
        } else {
          return _bind$23;
        }
        const _arg$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "c"), "useImportedCreator", []);
        let _tmp$10;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$10 = _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$10, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$26 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS857(_cont, new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS9698State__3(_cont_param$3, bindings$4, v_agent$4, v_response$4, v_setup$4, v_review$4, v_interrupt$3, v_release$2, v_h$3, v_pending$2, _$4, _bind$21, _bind$20, _cont$3, _err_cont$4, _arg$4));
            let _tmp$11;
            if (_bind$26.$tag === 1) {
              const _ok = _bind$26;
              _tmp$11 = _ok._0;
            } else {
              const _err$2 = _bind$26;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$12 = _tmp$11;
            if (_tmp$12.$tag === 1) {
              const _Some = _tmp$12;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$11;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _tmp$11 = _ok._0;
        } else {
          return _bind$25;
        }
        const _tmp$12 = _tmp$11;
        if (_tmp$12.$tag === 1) {
          const _Some = _tmp$12;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS9698State__3(_payload, bindings$4, v_agent$4, v_response$4, v_setup$4, v_review$4, v_interrupt$3, v_release$2, v_h$3, v_pending$2, _$4, _bind$21, _bind$20, _cont$3, _err_cont$4, _arg$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS858(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_denied = _State_0._2;
        const bindings = _State_0._1;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_denied, "c"), "create", []);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_denied, "storage");
        const _p$2 = () => {
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$3 = "Storage denied";
          return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$3]));
        };
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "setItem", _p$2);
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_denied, "c"), "save", []);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "equal", [_tmp$5, false]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_denied, "c"), "state"), "status");
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$3 = "Storage denied";
        const _p$4 = "";
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "match", [_tmp$7, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$8, [_p$3, _p$4])]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "ok", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_denied, "c"), "state"), "created"), "imported_from")]);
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
        const _err_cont = _State_1._7;
        const _cont = _State_1._6;
        const v_collision = _State_1._5;
        const v_first = _State_1._4;
        const v_adopt = _State_1._3;
        const v_setup = _State_1._2;
        const bindings$2 = _State_1._1;
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_collision, "c"), "create", []);
        let _tmp$10;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$10 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "equal", [_tmp$10, false]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_collision, "c"), "save", []);
        let _tmp$12;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$12 = _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$11, "equal", [_tmp$12, false]);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_collision, "c"), "state"), "records"), _M0FP36vectie14moondesk_2dweb6bridge4list([v_first])]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_setup.val, []);
        let v_denied$2;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          v_denied$2 = _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_adopt.val, [v_denied$2]);
        let _tmp$13;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$13 = _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$13, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$16 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS858(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS10608State__0(_cont_param, bindings$2, v_denied$2));
            let _tmp$14;
            if (_bind$16.$tag === 1) {
              const _ok = _bind$16;
              _tmp$14 = _ok._0;
            } else {
              const _err$2 = _bind$16;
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
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$14 = _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$15 = _tmp$14;
        if (_tmp$15.$tag === 1) {
          const _Some = _tmp$15;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS10608State__0(_payload, bindings$2, v_denied$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._7;
        const _cont$2 = _State_2._6;
        const v_first$2 = _State_2._5;
        const v_h = _State_2._4;
        const v_adopt$2 = _State_2._3;
        const v_setup$2 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "create", []);
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "save", []);
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert"), "notEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "created"), "id"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_first$2, "id")]);
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "created"), "revision"), 1]);
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "records"), "length"), 2]);
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _ok._0;
        } else {
          return _bind$20;
        }
        const _tmp$16 = v_setup$2.val;
        const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge4list([v_first$2]);
        const _p$5 = () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_first$2, "id");
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$16, [_tmp$17, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _p$5 }], 1))]);
        let v_collision$2;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          v_collision$2 = _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_adopt$2.val, [v_collision$2]);
        let _tmp$18;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$18 = _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$18, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$24 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS858(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS10608State__1(_cont_param, bindings$3, v_setup$2, v_adopt$2, v_first$2, v_collision$2, _cont$2, _err_cont$2));
            let _tmp$19;
            if (_bind$24.$tag === 1) {
              const _ok = _bind$24;
              _tmp$19 = _ok._0;
            } else {
              const _err$2 = _bind$24;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$20 = _tmp$19;
            if (_tmp$20.$tag === 1) {
              const _Some = _tmp$20;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$19;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$19 = _ok._0;
        } else {
          return _bind$23;
        }
        const _tmp$20 = _tmp$19;
        if (_tmp$20.$tag === 1) {
          const _Some = _tmp$20;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS10608State__1(_payload, bindings$3, v_setup$2, v_adopt$2, v_first$2, v_collision$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._7;
        const _cont$3 = _State_3._6;
        const v_first$3 = _State_3._5;
        const v_h$2 = _State_3._4;
        const v_adopt$3 = _State_3._3;
        const v_setup$3 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "c");
        const _p$6 = "destination-workspace";
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$21, "chooseImportBook", [_p$6]);
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "c"), "useImportedCreator", []);
        let _tmp$22;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _tmp$22 = _ok._0;
        } else {
          return _bind$25;
        }
        const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$22, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$27 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS858(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS10608State__2(_cont_param, bindings$4, v_setup$3, v_adopt$3, v_h$2, v_first$3, _cont$3, _err_cont$3));
            let _tmp$23;
            if (_bind$27.$tag === 1) {
              const _ok = _bind$27;
              _tmp$23 = _ok._0;
            } else {
              const _err$2 = _bind$27;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$24 = _tmp$23;
            if (_tmp$24.$tag === 1) {
              const _Some = _tmp$24;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$23;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _tmp$23 = _ok._0;
        } else {
          return _bind$26;
        }
        const _tmp$24 = _tmp$23;
        if (_tmp$24.$tag === 1) {
          const _Some = _tmp$24;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS10608State__2(_payload, bindings$4, v_setup$3, v_adopt$3, v_h$2, v_first$3, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._10;
        const _cont$4 = _State_4._9;
        const v_h$3 = _State_4._8;
        const v_clone = _State_4._7;
        const v_adopt$4 = _State_4._6;
        const v_setup$4 = _State_4._5;
        const v_encoded = _State_4._4;
        const v_file = _State_4._3;
        const v_source = _State_4._2;
        const bindings$5 = _State_4._1;
        const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "c"), "create", []);
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _ok._0;
        } else {
          return _bind$27;
        }
        const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "c"), "save", []);
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _ok._0;
        } else {
          return _bind$28;
        }
        const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_clone, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "c"), "state"), "created")]);
        let v_first$4;
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          v_first$4 = _ok._0;
        } else {
          return _bind$29;
        }
        const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "c");
        const _tmp$26 = v_file.val;
        const _tmp$27 = v_encoded.val;
        const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_source.val, []);
        let _tmp$28;
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _tmp$28 = _ok._0;
        } else {
          return _bind$30;
        }
        const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$27, [_tmp$28]);
        let _tmp$29;
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _tmp$29 = _ok._0;
        } else {
          return _bind$31;
        }
        const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$26, [_tmp$29]);
        let _tmp$30;
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _tmp$30 = _ok._0;
        } else {
          return _bind$32;
        }
        const _bind$33 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$25, "importCreatorFile", [_tmp$30]);
        let _tmp$31;
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          _tmp$31 = _ok._0;
        } else {
          return _bind$33;
        }
        const _bind$34 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$31, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$35 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS858(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS10608State__3(_cont_param, bindings$5, v_setup$4, v_adopt$4, v_h$3, v_first$4, _cont$4, _err_cont$4));
            let _tmp$32;
            if (_bind$35.$tag === 1) {
              const _ok = _bind$35;
              _tmp$32 = _ok._0;
            } else {
              const _err$2 = _bind$35;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$33 = _tmp$32;
            if (_tmp$33.$tag === 1) {
              const _Some = _tmp$33;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$32;
        if (_bind$34.$tag === 1) {
          const _ok = _bind$34;
          _tmp$32 = _ok._0;
        } else {
          return _bind$34;
        }
        const _tmp$33 = _tmp$32;
        if (_tmp$33.$tag === 1) {
          const _Some = _tmp$33;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS10608State__3(_payload, bindings$5, v_setup$4, v_adopt$4, v_h$3, v_first$4, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS859(_state) {
  const _State_0 = _state;
  const v_h = _State_0._2;
  const bindings = _State_0._1;
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "create", []);
  let _tmp$3;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$3 = _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "equal", [_tmp$3, false]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "status");
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
  const _p$2 = "distinct identity";
  const _p$3 = "";
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "match", [_tmp$5, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_p$2, _p$3])]);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "created"), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "writes"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _ok._0;
  } else {
    return _bind$7;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS860(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._4;
        const v_h = _State_0._3;
        const v_created = _State_0._2;
        const bindings = _State_0._1;
        const _cont_param = _State_0._0;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_cont_param, false]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "exportSaved", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_created.val, "id")]);
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$4, false]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "created"), v_created.val]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._8;
        const _cont = _State_1._7;
        const v_h$2 = _State_1._6;
        const v_created$2 = _State_1._5;
        const v_encoded = _State_1._4;
        const v_file = _State_1._3;
        const v_source = _State_1._2;
        const bindings$2 = _State_1._1;
        const _arg$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "c");
        const _tmp$6 = v_file.val;
        const _tmp$7 = v_encoded.val;
        const _tmp$8 = v_source.val;
        const _p$2 = "different";
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$8, [_p$2]);
        let _tmp$9;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$9 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$7, [_tmp$9]);
        let _tmp$10;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$10 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$6, [_tmp$10]);
        let _tmp$11;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$11 = _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "importCreatorFile", [_tmp$11]);
        let _tmp$12;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$12 = _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$12, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$12 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS860(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS11598State__0(_cont_param$2, bindings$2, v_created$2, v_h$2, _arg$2));
            let _tmp$13;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _tmp$13 = _ok._0;
            } else {
              const _err$2 = _bind$12;
              _err = _err$2._0;
              break _L$2;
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
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS11598State__0(_payload, bindings$2, v_created$2, v_h$2, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _arg$3 = _State_2._10;
        const _err_cont$2 = _State_2._9;
        const _cont$2 = _State_2._8;
        const v_h$3 = _State_2._7;
        const v_created$3 = _State_2._6;
        const v_clone = _State_2._5;
        const v_encoded$2 = _State_2._4;
        const v_file$2 = _State_2._3;
        const v_source$2 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$3, "equal", [_cont_param$2, true]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "c"), "create", []);
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "c"), "save", []);
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_clone, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "c"), "state"), "created")]);
        let _tmp$15;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$15 = _ok._0;
        } else {
          return _bind$15;
        }
        v_created$3.val = _tmp$15;
        const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "c");
        const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_created$3.val, "id");
        const _p$3 = () => {
          const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$4 = "Browser blocked the download";
          return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$19, [_p$4]));
        };
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$17, "exportSaved", [_tmp$18, _p$3]);
        let _tmp$19;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$19 = _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$16, "equal", [_tmp$19, false]);
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "c"), "state"), "status");
        const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$4 = "blocked the download";
        const _p$5 = "";
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$20, "match", [_tmp$21, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$22, [_p$4, _p$5])]);
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "c"), "tryExample", []);
        let _tmp$23;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$23 = _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$23, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$21 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS860(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS11598State__1(_cont_param$3, bindings$3, v_source$2, v_file$2, v_encoded$2, v_created$3, v_h$3, _cont$2, _err_cont$2));
            let _tmp$24;
            if (_bind$21.$tag === 1) {
              const _ok = _bind$21;
              _tmp$24 = _ok._0;
            } else {
              const _err$2 = _bind$21;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$25 = _tmp$24;
            if (_tmp$25.$tag === 1) {
              const _Some = _tmp$25;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$24;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$24 = _ok._0;
        } else {
          return _bind$20;
        }
        const _tmp$25 = _tmp$24;
        if (_tmp$25.$tag === 1) {
          const _Some = _tmp$25;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS11598State__1(_payload, bindings$3, v_source$2, v_file$2, v_encoded$2, v_created$3, v_h$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._9;
        const _cont$3 = _State_3._8;
        const v_h$4 = _State_3._7;
        const v_created$4 = _State_3._6;
        const v_clone$2 = _State_3._5;
        const v_encoded$3 = _State_3._4;
        const v_file$3 = _State_3._3;
        const v_source$3 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h$4, "c");
        const _p$6 = "destination-workspace";
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$26, "chooseImportBook", [_p$6]);
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _ok._0;
        } else {
          return _bind$21;
        }
        const _arg$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$4, "c"), "useImportedCreator", []);
        let _tmp$27;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$27 = _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$27, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$24 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS860(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS11598State__2(_cont_param$3, bindings$4, v_source$3, v_file$3, v_encoded$3, v_clone$2, v_created$4, v_h$4, _cont$3, _err_cont$3, _arg$4));
            let _tmp$28;
            if (_bind$24.$tag === 1) {
              const _ok = _bind$24;
              _tmp$28 = _ok._0;
            } else {
              const _err$2 = _bind$24;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$29 = _tmp$28;
            if (_tmp$29.$tag === 1) {
              const _Some = _tmp$29;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$28;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$28 = _ok._0;
        } else {
          return _bind$23;
        }
        const _tmp$29 = _tmp$28;
        if (_tmp$29.$tag === 1) {
          const _Some = _tmp$29;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS11598State__2(_payload, bindings$4, v_source$3, v_file$3, v_encoded$3, v_clone$2, v_created$4, v_h$4, _cont$3, _err_cont$3, _arg$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _arg$5 = _State_4._11;
        const _err_cont$4 = _State_4._10;
        const _cont$4 = _State_4._9;
        const v_h$5 = _State_4._8;
        const v_offline = _State_4._7;
        const v_created$5 = _State_4._6;
        const v_clone$3 = _State_4._5;
        const v_encoded$4 = _State_4._4;
        const v_file$4 = _State_4._3;
        const v_source$4 = _State_4._2;
        const bindings$5 = _State_4._1;
        const _cont_param$3 = _State_4._0;
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$5, "equal", [_cont_param$3, false]);
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _ok._0;
        } else {
          return _bind$24;
        }
        const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
        const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$5, "c"), "state"), "status");
        const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$7 = "disconnected";
        const _p$8 = "";
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$30, "match", [_tmp$31, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$32, [_p$7, _p$8])]);
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _ok._0;
        } else {
          return _bind$25;
        }
        const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
        const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$5, "c"), "state"), "portableImport"), "creator"), "id");
        const _p$9 = "source";
        const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$33, "equal", [_tmp$34, _p$9]);
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _ok._0;
        } else {
          return _bind$26;
        }
        const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
        const _tmp$36 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$5, "c"), "state"), "draft"), "purpose");
        const _p$10 = "Keep original work";
        const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$35, "equal", [_tmp$36, _p$10]);
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _ok._0;
        } else {
          return _bind$27;
        }
        const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$5, "c"), "close", []);
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _ok._0;
        } else {
          return _bind$28;
        }
        v_offline.val = false;
        v_offline.val;
        const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$5, "c"), "open", []);
        let _tmp$37;
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _tmp$37 = _ok._0;
        } else {
          return _bind$29;
        }
        const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$37, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$31 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS860(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS11598State__3(_cont_param$4, bindings$5, v_source$4, v_file$4, v_encoded$4, v_clone$3, v_created$5, v_h$5, _cont$4, _err_cont$4));
            let _tmp$38;
            if (_bind$31.$tag === 1) {
              const _ok = _bind$31;
              _tmp$38 = _ok._0;
            } else {
              const _err$2 = _bind$31;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$39 = _tmp$38;
            if (_tmp$39.$tag === 1) {
              const _Some = _tmp$39;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$38;
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _tmp$38 = _ok._0;
        } else {
          return _bind$30;
        }
        const _tmp$39 = _tmp$38;
        if (_tmp$39.$tag === 1) {
          const _Some = _tmp$39;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS11598State__3(_payload, bindings$5, v_source$4, v_file$4, v_encoded$4, v_clone$3, v_created$5, v_h$5, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._10;
        const _cont$5 = _State_5._9;
        const v_h$6 = _State_5._8;
        const v_offline$2 = _State_5._7;
        const v_created$6 = _State_5._6;
        const v_clone$4 = _State_5._5;
        const v_encoded$5 = _State_5._4;
        const v_file$5 = _State_5._3;
        const v_source$5 = _State_5._2;
        const bindings$6 = _State_5._1;
        const _tmp$40 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h$6, "c");
        const _p$11 = "purpose";
        const _p$12 = "Keep original work";
        const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$40, "edit", [_p$11, _p$12]);
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _ok._0;
        } else {
          return _bind$31;
        }
        v_offline$2.val = true;
        v_offline$2.val;
        const _arg$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert");
        const _tmp$41 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h$6, "c");
        const _tmp$42 = v_file$5.val;
        const _tmp$43 = v_encoded$5.val;
        const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_source$5.val, []);
        let _tmp$44;
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _tmp$44 = _ok._0;
        } else {
          return _bind$32;
        }
        const _bind$33 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$43, [_tmp$44]);
        let _tmp$45;
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          _tmp$45 = _ok._0;
        } else {
          return _bind$33;
        }
        const _bind$34 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$42, [_tmp$45]);
        let _tmp$46;
        if (_bind$34.$tag === 1) {
          const _ok = _bind$34;
          _tmp$46 = _ok._0;
        } else {
          return _bind$34;
        }
        const _bind$35 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$41, "importCreatorFile", [_tmp$46]);
        let _tmp$47;
        if (_bind$35.$tag === 1) {
          const _ok = _bind$35;
          _tmp$47 = _ok._0;
        } else {
          return _bind$35;
        }
        const _bind$36 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$47, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$37 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS860(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS11598State__4(_cont_param$4, bindings$6, v_source$5, v_file$5, v_encoded$5, v_clone$4, v_created$6, v_offline$2, v_h$6, _cont$5, _err_cont$5, _arg$6));
            let _tmp$48;
            if (_bind$37.$tag === 1) {
              const _ok = _bind$37;
              _tmp$48 = _ok._0;
            } else {
              const _err$2 = _bind$37;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$49 = _tmp$48;
            if (_tmp$49.$tag === 1) {
              const _Some = _tmp$49;
              const _payload = _Some._0;
              _cont$5(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
        let _tmp$48;
        if (_bind$36.$tag === 1) {
          const _ok = _bind$36;
          _tmp$48 = _ok._0;
        } else {
          return _bind$36;
        }
        const _tmp$49 = _tmp$48;
        if (_tmp$49.$tag === 1) {
          const _Some = _tmp$49;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS11598State__4(_payload, bindings$6, v_source$5, v_file$5, v_encoded$5, v_clone$4, v_created$6, v_offline$2, v_h$6, _cont$5, _err_cont$5, _arg$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS861(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_other = _State_0._3;
      const v_h = _State_0._2;
      const bindings = _State_0._1;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "save", []);
      let _tmp$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$4 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$4, true]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "records");
      const _p$2 = (v_item) => {
        const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "id"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_other, "id"));
        return _p$3;
      };
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "find", [_p$2]);
      let _tmp$7;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$7 = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "deepEqual", [_tmp$7, v_other]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._7;
      const _cont = _State_1._6;
      const v_h = _State_1._5;
      const v_book = _State_1._4;
      const v_clone = _State_1._3;
      const v_source = _State_1._2;
      const bindings = _State_1._1;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "create", []);
      let _tmp$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$4 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$4, true]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_clone, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "created")]);
      let v_imported;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        v_imported = _ok._0;
      } else {
        return _bind$5;
      }
      const object_18708 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
      const _tmp$6 = v_source.val;
      const _p$2 = "other";
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$6, [_p$2]);
      let _tmp$7;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$7 = _ok._0;
      } else {
        return _bind$6;
      }
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "assign", [object_18708, _tmp$7]);
      const object_18736 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_18736, v_book]);
      const _p$3 = "destination-workspace";
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_18736, "workspace_id", _p$3);
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_18708, "book", object_18736);
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
      const _p$4 = "moondesk.specialist-library.v1";
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "contract", _1: _p$4 }, { _0: "records", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([object_18708]) }], 2))]);
      let v_external;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        v_external = _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "storage"), "setItem", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "key"), v_external]);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "save", []);
      let _tmp$10;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$10 = _ok._0;
      } else {
        return _bind$9;
      }
      const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "equal", [_tmp$10, false]);
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _ok._0;
      } else {
        return _bind$10;
      }
      const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "status");
      const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$5 = "another window";
      const _p$6 = "";
      const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$11, "match", [_tmp$12, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$13, [_p$5, _p$6])]);
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _ok._0;
      } else {
        return _bind$11;
      }
      const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "storage"), "getItem", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "key")]);
      let _tmp$15;
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        _tmp$15 = _ok._0;
      } else {
        return _bind$12;
      }
      const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$14, "equal", [_tmp$15, v_external]);
      if (_bind$13.$tag === 1) {
        const _ok = _bind$13;
        _ok._0;
      } else {
        return _bind$13;
      }
      const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "created"), v_imported]);
      if (_bind$14.$tag === 1) {
        const _ok = _bind$14;
        _ok._0;
      } else {
        return _bind$14;
      }
      const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "close", []);
      if (_bind$15.$tag === 1) {
        const _ok = _bind$15;
        _ok._0;
      } else {
        return _bind$15;
      }
      const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "open", []);
      let _tmp$16;
      if (_bind$16.$tag === 1) {
        const _ok = _bind$16;
        _tmp$16 = _ok._0;
      } else {
        return _bind$16;
      }
      const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$16, (_cont_param) => {
        let _err;
        _L: {
          const _bind$18 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS861(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS12788State__0(_cont_param, bindings, v_h, object_18708));
          let _tmp$17;
          if (_bind$18.$tag === 1) {
            const _ok = _bind$18;
            _tmp$17 = _ok._0;
          } else {
            const _err$2 = _bind$18;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$18 = _tmp$17;
          if (_tmp$18.$tag === 1) {
            const _Some = _tmp$18;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$17;
      if (_bind$17.$tag === 1) {
        const _ok = _bind$17;
        _tmp$17 = _ok._0;
      } else {
        return _bind$17;
      }
      const _tmp$18 = _tmp$17;
      if (_tmp$18.$tag === 1) {
        const _Some = _tmp$18;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS12788State__0(_payload, bindings, v_h, object_18708);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS862(_state) {
  const _State_0 = _state;
  const v_h = _State_0._3;
  const v_clone = _State_0._2;
  const bindings = _State_0._1;
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "create", []);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "save", []);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_clone, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "created")]);
  let v_imported;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    v_imported = _ok._0;
  } else {
    return _bind$5;
  }
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "forkSaved", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_imported, "id")]);
  let _tmp$3;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _tmp$3 = _ok._0;
  } else {
    return _bind$6;
  }
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "equal", [_tmp$3, true]);
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _ok._0;
  } else {
    return _bind$7;
  }
  const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "draft"), "imported_from"), _M0FP36vectie14moondesk_2dweb6bridge7missing]);
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _ok._0;
  } else {
    return _bind$8;
  }
  const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "draft"), "variant"), "source_id"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_imported, "id")]);
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _ok._0;
  } else {
    return _bind$9;
  }
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "create", []);
  let _tmp$5;
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _tmp$5 = _ok._0;
  } else {
    return _bind$10;
  }
  const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "equal", [_tmp$5, true]);
  if (_bind$11.$tag === 1) {
    const _ok = _bind$11;
    _ok._0;
  } else {
    return _bind$11;
  }
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "save", []);
  let _tmp$7;
  if (_bind$12.$tag === 1) {
    const _ok = _bind$12;
    _tmp$7 = _ok._0;
  } else {
    return _bind$12;
  }
  const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "equal", [_tmp$7, true]);
  if (_bind$13.$tag === 1) {
    const _ok = _bind$13;
    _ok._0;
  } else {
    return _bind$13;
  }
  const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "records");
  const _p$2 = (v_item) => {
    const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "id"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_imported, "id"));
    return _p$3;
  };
  const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "find", [_p$2]);
  let _tmp$10;
  if (_bind$14.$tag === 1) {
    const _ok = _bind$14;
    _tmp$10 = _ok._0;
  } else {
    return _bind$14;
  }
  const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "deepEqual", [_tmp$10, v_imported]);
  if (_bind$15.$tag === 1) {
    const _ok = _bind$15;
    _ok._0;
  } else {
    return _bind$15;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS863(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_h = _State_0._2;
      const bindings = _State_0._1;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "loading"), false]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _arg = _State_1._10;
      const _err_cont = _State_1._9;
      const _cont = _State_1._8;
      const v_opening = _State_1._7;
      const v_h = _State_1._6;
      const v_read = _State_1._5;
      const v_release = _State_1._4;
      const v_response = _State_1._3;
      const v_agent = _State_1._2;
      const bindings = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_cont_param, false]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [v_read.val, false]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "portableImport"), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$3 = v_release.val;
      const _tmp$4 = v_response.val;
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_agent.val, []);
      let _tmp$5;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$5 = _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$4, [_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$5])]);
      let _tmp$6;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$6 = _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_tmp$6]);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(v_opening, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$10 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS863(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS13288State__0(_cont_param$2, bindings, v_h));
          let _tmp$7;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$7 = _ok._0;
          } else {
            const _err$2 = _bind$10;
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
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$7 = _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$8 = _tmp$7;
      if (_tmp$8.$tag === 1) {
        const _Some = _tmp$8;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS13288State__0(_payload, bindings, v_h);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initialize(bindings) {
  const v_source = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_agent = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_response = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_file = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_encoded = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_setup = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_review = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_adopt = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = (arg_0, arg_1) => {
    const v_records = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => _M0FP36vectie14moondesk_2dweb6bridge4list([]));
    const v_overrides = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    const v_scope = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    v_scope.val = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_overrides, "scope"), () => {
      const _p$3 = "destination-library";
      return _p$3;
    });
    const v_key = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "specialistStorageKeyFor"), [v_scope.val]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Map");
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
    const _p$3 = "moondesk.specialist-library.v1";
    const v_values = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge4list([v_key, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "contract", _1: _p$3 }, { _0: "records", _1: v_records }], 2))])])])]);
    const v_reads = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const v_writes = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const v_dispatches = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const v_requests = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const _p$4 = (v_key$2) => {
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_reads, "push", [v_key$2]);
      return _M0FP36vectie14moondesk_2dweb6bridge8or__else(_M0FP36vectie14moondesk_2dweb6bridge4call(v_values, "get", [v_key$2]), () => _M0FP36vectie14moondesk_2dweb6bridge11null__value);
    };
    const _tmp$4 = { _0: "getItem", _1: _p$4 };
    const _p$5 = (v_key$2, v_value) => {
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_writes, "push", [v_key$2]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_values, "set", [v_key$2, v_value]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_storage = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, { _0: "setItem", _1: _p$5 }], 2));
    const v_serial = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const v_agents = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_agent.val, [])]));
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "createSpecialistController");
    const object_2186 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_2186, "scope", v_scope.val);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_2186, "storage", v_storage);
    const _p$6 = () => {
      const _p$7 = "local-";
      v_serial.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_serial.val, 1);
      return _M0FP36vectie14moondesk_2dweb6bridge3add(_p$7, v_serial.val);
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_2186, "id", _p$6);
    const _p$7 = (v_url) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_requests, "push", [v_url]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_response.val, [v_agents.val]);
      let _tmp$6;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$6 = _ok._0;
      } else {
        return _bind$4;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$6));
    });
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_2186, "fetch", _p$7);
    const _p$8 = (v_args) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_dispatches, "push", [v_args]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_2186, "dispatch", _M0FP36vectie14moondesk_2dweb6bridge8variadic(_p$8));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_2186, v_overrides]);
    const v_controller = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [object_2186]);
    const _tmp$6 = { _0: "c", _1: v_controller };
    const _tmp$7 = { _0: "scope", _1: v_scope.val };
    const _tmp$8 = { _0: "key", _1: v_key };
    const _tmp$9 = { _0: "values", _1: v_values };
    const _tmp$10 = { _0: "reads", _1: v_reads };
    const _tmp$11 = { _0: "writes", _1: v_writes };
    const _tmp$12 = { _0: "storage", _1: v_storage };
    const _tmp$13 = { _0: "dispatches", _1: v_dispatches };
    const _tmp$14 = { _0: "requests", _1: v_requests };
    const _p$9 = (v_value) => {
      v_agents.val = v_value;
      v_agents.val;
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, _tmp$14, { _0: "setAgents", _1: _p$9 }], 10));
  };
  v_setup.val = _p$2;
  const _p$3 = (v_h, arg_1) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge9defaultedHRPC15error5Error(arg_1, () => _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_source.val, []));
    let v_record;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_record = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "open", []);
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
        const _bind$6 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS848(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2078State__1(_cont_param, bindings, v_file, v_encoded, v_h, v_record, _cont, _err_cont));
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
      return _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS848(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2078State__1(_payload, bindings, v_file, v_encoded, v_h, v_record, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_review.val = _p$3;
  const _p$4 = (v_h, arg_1) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge9defaultedHRPC15error5Error(arg_1, () => _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_source.val, []));
    let v_record;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_record = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_review.val, [v_h, v_record]);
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
        const _bind$6 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS849(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2418State__1(_cont_param, bindings, v_h, _cont, _err_cont));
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
      return _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS849(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2418State__1(_payload, bindings, v_h, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_adopt.val = _p$4;
  const _p$5 = (v_value) => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_value])]);
  const v_clone = _p$5;
  const _p$6 = "source-workspace";
  const _tmp$2 = { _0: "workspace_id", _1: _p$6 };
  const _p$7 = "same-book";
  const _tmp$3 = { _0: "book_id", _1: _p$7 };
  const _p$8 = "1.0.0";
  const _tmp$4 = { _0: "version", _1: _p$8 };
  const _p$9 = "Source Book";
  const v_book = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, { _0: "name", _1: _p$9 }], 4));
  const _p$10 = (arg_0) => {
    const v_id = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => {
      const _p$11 = "source";
      return _p$11;
    });
    const _p$11 = "moondesk.specialist-preset.v1";
    const _tmp$5 = { _0: "contract", _1: _p$11 };
    const _tmp$6 = { _0: "id", _1: v_id };
    const _tmp$7 = { _0: "revision", _1: 4 };
    const _p$12 = `Creator ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_id)}`;
    const _tmp$8 = { _0: "name", _1: _p$12 };
    const _p$13 = "Inspect selected evidence";
    const _tmp$9 = { _0: "purpose", _1: _p$13 };
    const _p$14 = "Explain the monthly report";
    const _tmp$10 = { _0: "example", _1: _p$14 };
    const object_650 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_650, v_book]);
    const _tmp$11 = { _0: "book", _1: object_650 };
    const _p$15 = "Citations";
    const _tmp$12 = { _0: "capabilities", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$15]) };
    const _p$16 = "wiki/method.md";
    const _p$17 = "raw/report.md";
    const _tmp$13 = { _0: "knowledge_paths", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$16, _p$17]) };
    const _p$18 = "moondesk.specialist-task-form.v1";
    const _tmp$14 = { _0: "contract", _1: _p$18 };
    const _p$19 = "Explain {{topic}} for {{audience}}";
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, { _0: "task_form", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, { _0: "template", _1: _p$19 }], 2)) }], 10));
  };
  v_source.val = _p$10;
  const _p$11 = (arg_0, arg_1) => {
    const v_workspace = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => {
      const _p$12 = "destination-workspace";
      return _p$12;
    });
    const v_patch = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    const object_929 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_929, v_book]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_929, "workspace_id", v_workspace);
    const _p$12 = "Installed Book";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_929, "name", _p$12);
    const _p$13 = "moonsuite.agent-passport.v1";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_929, "contract_id", _p$13);
    const _p$14 = "moonbook";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_929, "source_kind", _p$14);
    const _p$15 = "ready";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_929, "status", _p$15);
    const _p$16 = "Citations";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_929, "capabilities", _M0FP36vectie14moondesk_2dweb6bridge4list([_p$16]));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_929, v_patch]);
    return object_929;
  };
  v_agent.val = _p$11;
  const _p$12 = (v_agents) => {
    const _tmp$5 = { _0: "ok", _1: true };
    const _p$13 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
      const _p$14 = "moonsuite.agent-catalog.v1";
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "contract_id", _1: _p$14 }, { _0: "ok", _1: true }, { _0: "agents", _1: v_agents }], 3))));
    });
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, { _0: "json", _1: _p$13 }], 2));
  };
  v_response.val = _p$12;
  const _p$13 = (v_content, arg_1) => {
    const v_name = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => {
      const _p$14 = "chosen.creator.json";
      return _p$14;
    });
    let v_bytes;
    const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge4kind(v_content);
    const _p$15 = "string";
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_p$14, _p$15);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$16)) {
      v_bytes = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("TextEncoder"), []), "encode", [v_content]);
    } else {
      v_bytes = v_content;
    }
    const _tmp$5 = { _0: "name", _1: v_name };
    const _tmp$6 = { _0: "size", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_bytes, "byteLength") };
    const _p$17 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_bytes, "buffer"), "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_bytes, "byteOffset"), _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_bytes, "byteOffset"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_bytes, "byteLength"))]);
      let _tmp$7;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$7 = _ok._0;
      } else {
        return _bind$3;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$7));
    });
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, { _0: "arrayBuffer", _1: _p$17 }], 3));
  };
  v_file.val = _p$13;
  const _p$14 = (v_record) => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "contract", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "portableContract") }, { _0: "creator", _1: v_record }], 2))]);
  v_encoded.val = _p$14;
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$15 = "saved export is an allowlisted exact revision, excludes transient state and never reads another origin or library";
  const _p$16 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const object_3074 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_source.val, []);
    let _tmp$7;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$7 = _ok._0;
    } else {
      return _bind$3;
    }
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "assign", [object_3074, _tmp$7]);
    const _p$17 = "never-export-this";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_3074, "ignored_legacy_state", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "token", _1: _p$17 }], 1)));
    const _tmp$8 = v_setup.val;
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge4list([object_3074]);
    const _p$18 = "original-library";
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$8, [_tmp$9, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "scope", _1: _p$18 }], 1))]);
    let v_h;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      v_h = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "open", []);
    let _tmp$10;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$10 = _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$10, (_cont_param) => {
      let _err;
      _L: {
        const _bind$7 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS850(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2808State__0(_cont_param, bindings, v_source, v_h));
        let _tmp$11;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$11 = _ok._0;
        } else {
          const _err$2 = _bind$7;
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
    let _tmp$11;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$11 = _ok._0;
    } else {
      return _bind$6;
    }
    const _tmp$12 = _tmp$11;
    if (_tmp$12.$tag === 1) {
      const _Some = _tmp$12;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS850(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2808State__0(_payload, bindings, v_source, v_h));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_p$15, _p$16]);
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$17 = "explicit import rebinds exact installed Book, creates fresh identity, then ordinary Create/Try/Save/reload";
  const _p$18 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_workspace = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_records = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const object_4150 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _tmp$8 = v_source.val;
    const _p$19 = "local-existing";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$8, [_p$19]);
    let _tmp$9;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$9 = _ok._0;
    } else {
      return _bind$3;
    }
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "assign", [object_4150, _tmp$9]);
    const object_4187 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_4187, v_book]);
    const _p$20 = "destination-workspace";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_4187, "workspace_id", _p$20);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_4150, "book", object_4187);
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_setup.val, [_M0FP36vectie14moondesk_2dweb6bridge4list([object_4150])]);
    let v_h;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      v_h = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_review.val, [v_h]);
    let _tmp$10;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$10 = _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$10, (_cont_param) => {
      let _err;
      _L: {
        const _bind$7 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS851(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2978State__4(_cont_param, bindings, v_source, v_setup, v_workspace, v_records, object_4150, v_h, _cont, _err_cont));
        let _tmp$11;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$11 = _ok._0;
        } else {
          const _err$2 = _bind$7;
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
    let _tmp$11;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$11 = _ok._0;
    } else {
      return _bind$6;
    }
    const _tmp$12 = _tmp$11;
    if (_tmp$12.$tag === 1) {
      const _Some = _tmp$12;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS851(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS2978State__4(_payload, bindings, v_source, v_setup, v_workspace, v_records, object_4150, v_h, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$17, _p$18]);
  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$19 = "composition, nested task forms, variant lineage and ordered handoffs survive portable round trip without adopting source identities";
  const _p$20 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$8 = v_source.val;
    const _p$21 = "researcher";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$8, [_p$21]);
    let _tmp$9;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$9 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$10 = _tmp$9;
    const _tmp$11 = v_source.val;
    const _p$22 = "critic";
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$11, [_p$22]);
    let _tmp$12;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$12 = _ok._0;
    } else {
      return _bind$4;
    }
    const v_stages = _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$10, _tmp$12]);
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_stages, _M0FP36vectie14moondesk_2dweb6bridge4text(1));
    const _p$23 = "moondesk.specialist-variant.v1";
    const _tmp$14 = { _0: "contract", _1: _p$23 };
    const _p$24 = "prior-critic";
    const _tmp$15 = { _0: "source_id", _1: _p$24 };
    const _tmp$16 = { _0: "source_revision", _1: 2 };
    const _p$25 = "Prior critic";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$13, "variant", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, _tmp$15, _tmp$16, { _0: "source_name", _1: _p$25 }], 4)));
    const object_6629 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _tmp$18 = v_source.val;
    const _p$26 = "composed";
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$18, [_p$26]);
    let _tmp$19;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$19 = _ok._0;
    } else {
      return _bind$5;
    }
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "assign", [object_6629, _tmp$19]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_6629, "revision", 8);
    const _p$27 = "moondesk.specialist-variant.v1";
    const _tmp$20 = { _0: "contract", _1: _p$27 };
    const _p$28 = "prior";
    const _tmp$21 = { _0: "source_id", _1: _p$28 };
    const _tmp$22 = { _0: "source_revision", _1: 5 };
    const _p$29 = "Prior composition";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_6629, "variant", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$20, _tmp$21, _tmp$22, { _0: "source_name", _1: _p$29 }], 4)));
    const _p$30 = "moondesk.specialist-composition.v1";
    const _tmp$23 = { _0: "contract", _1: _p$30 };
    const _p$31 = (v_source$2, v_index) => {
      const _tmp$24 = { _0: "source", _1: v_source$2 };
      const _p$32 = `Stage ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_index, 1))} output`;
      return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$24, { _0: "handoff", _1: _p$32 }], 2));
    };
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_stages, "map", [_p$31]);
    let _tmp$24;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$24 = _ok._0;
    } else {
      return _bind$6;
    }
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_6629, "composition", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$23, { _0: "stages", _1: _tmp$24 }], 2)));
    const _tmp$25 = v_setup.val;
    const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge4list([object_6629]);
    const _p$32 = "other-origin-simulation";
    const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$25, [_tmp$26, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "scope", _1: _p$32 }], 1))]);
    let v_origin;
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      v_origin = _ok._0;
    } else {
      return _bind$7;
    }
    const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_origin, "c"), "open", []);
    let _tmp$27;
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      _tmp$27 = _ok._0;
    } else {
      return _bind$8;
    }
    const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$27, (_cont_param) => {
      let _err;
      _L: {
        const _bind$10 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS852(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS3918State__3(_cont_param, bindings, v_file, v_setup, v_book, v_stages, object_6629, v_origin, _cont, _err_cont));
        let _tmp$28;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$28 = _ok._0;
        } else {
          const _err$2 = _bind$10;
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
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      _tmp$28 = _ok._0;
    } else {
      return _bind$9;
    }
    const _tmp$29 = _tmp$28;
    if (_tmp$29.$tag === 1) {
      const _Some = _tmp$29;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS852(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS3918State__3(_payload, bindings, v_file, v_setup, v_book, v_stages, object_6629, v_origin, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$19, _p$20]);
  const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$21 = "unknown authority/runtime fields, unsafe references, invalid forms and nested source mutations are rejected with unchanged work/storage";
  const _p$22 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _p$23 = (v_data) => {
      const _p$24 = "shell";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_data, "permissions", _M0FP36vectie14moondesk_2dweb6bridge4list([_p$24]));
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _p$24 = (v_data) => {
      const _p$25 = "moondesk.specialist-library.v1";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_data, "contract", _p$25);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _p$25 = (v_data) => {
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_data, "creator");
      const _p$26 = "shell";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$9, "permissions", _M0FP36vectie14moondesk_2dweb6bridge4list([_p$26]));
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _p$26 = (v_data) => {
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_data, "creator"), "book");
      const _p$27 = "owner";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$9, "authority", _p$27);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _p$27 = (v_data) => {
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_data, "creator");
      const _p$28 = "raw/../secrets";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$9, "knowledge_paths", _M0FP36vectie14moondesk_2dweb6bridge4list([_p$28]));
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _p$28 = (v_data) => {
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_data, "creator"), "task_form");
      const _p$29 = "{{constructor}}";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$9, "template", _p$29);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _p$29 = (v_data) => {
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_data, "creator"), "task_form");
      const _p$30 = "run";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$9, "taskValues", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "topic", _1: _p$30 }], 1)));
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _p$30 = (v_data) => {
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_data, "creator");
      const _p$31 = "bad";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$9, "imported_from", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "contract", _1: _p$31 }], 1)));
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _p$31 = (v_data) => {
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_data, "creator");
      const _p$32 = "moondesk.specialist-composition.v1";
      const _tmp$10 = { _0: "contract", _1: _p$32 };
      const _tmp$11 = v_source.val;
      const _p$33 = "a";
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_p$33]);
      const _tmp$13 = v_source.val;
      const _p$34 = "b";
      const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$12, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [_p$34])]);
      const _p$35 = (v_source$2) => {
        const _tmp$15 = { _0: "source", _1: v_source$2 };
        const _p$36 = "next";
        return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$15, { _0: "handoff", _1: _p$36 }], 2));
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$9, "composition", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, { _0: "stages", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "map", [_p$35]) }], 2)));
      const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_data, "creator"), "composition"), "stages"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "source");
      const _p$36 = "shell";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$15, "tools", _M0FP36vectie14moondesk_2dweb6bridge4list([_p$36]));
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _p$32 = (v_data) => {
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_data, "creator");
      const _p$33 = "moondesk.specialist-composition.v1";
      const _tmp$10 = { _0: "contract", _1: _p$33 };
      const _tmp$11 = v_source.val;
      const _p$34 = "a";
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_p$34]);
      const _tmp$13 = v_source.val;
      const _p$35 = "b";
      const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$12, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [_p$35])]);
      const _p$36 = (v_source$2) => {
        const _tmp$15 = { _0: "source", _1: v_source$2 };
        const _p$37 = "next";
        return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$15, { _0: "handoff", _1: _p$37 }], 2));
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$9, "composition", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, { _0: "stages", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "map", [_p$36]) }], 2)));
      const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_data, "creator"), "composition"), "stages"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "source"), "task_form");
      const _p$37 = "{{bad-key}}";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$15, "template", _p$37);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_cases = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$23, _p$24, _p$25, _p$26, _p$27, _p$28, _p$29, _p$30, _p$31, _p$32]);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_cases);
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    return _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS853(_cont, new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS4659_2afor__1(0, bindings, v_source, v_file, v_encoded, v_setup, _bind$4, _bind$5, _err_cont));
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_p$21, _p$22]);
  const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$23 = "Book matching requires explicit workspace selection and rechecks ID/version/status/capabilities at adoption and Try";
  const _p$24 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_setup.val, []);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_agent.val, []);
    let _tmp$10;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$10 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$11 = _tmp$10;
    const _tmp$12 = v_agent.val;
    const _p$25 = "second-local-workspace";
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$12, [_p$25]);
    let _tmp$13;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$13 = _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "setAgents", [_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$11, _tmp$13])]);
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _ok._0;
    } else {
      return _bind$6;
    }
    const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "open", []);
    let _tmp$14;
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _tmp$14 = _ok._0;
    } else {
      return _bind$7;
    }
    const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$14, (_cont_param) => {
      let _err;
      _L: {
        const _bind$9 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS854(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5249State__10(_cont_param, bindings, v_source, v_agent, v_file, v_encoded, v_h, _cont, _err_cont));
        let _tmp$15;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$15 = _ok._0;
        } else {
          const _err$2 = _bind$9;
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
    let _tmp$15;
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      _tmp$15 = _ok._0;
    } else {
      return _bind$8;
    }
    const _tmp$16 = _tmp$15;
    if (_tmp$16.$tag === 1) {
      const _Some = _tmp$16;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS854(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS5249State__10(_payload, bindings, v_source, v_agent, v_file, v_encoded, v_h, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$23, _p$24]);
  const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$25 = "invalid UTF-8, malformed JSON, excessive size and oversized briefs remain bounded and never overwrite";
  const _p$26 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_setup.val, []);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "open", []);
    let _tmp$11;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$11 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$11, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS855(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7058State__4(_cont_param, bindings, v_source, v_file, v_encoded, v_h, _cont, _err_cont));
        let _tmp$12;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$12 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$13 = _tmp$12;
        if (_tmp$13.$tag === 1) {
          const _Some = _tmp$13;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$12;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$12 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$13 = _tmp$12;
    if (_tmp$13.$tag === 1) {
      const _Some = _tmp$13;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS855(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7058State__4(_payload, bindings, v_source, v_file, v_encoded, v_h, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_p$25, _p$26]);
  const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$27 = "Cancel, Close, a newer file and navigation invalidate delayed import reads without replacing drafts";
  const _p$28 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_release = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_setup.val, []);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "open", []);
    let _tmp$12;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$12 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$12, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS856(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__9(_cont_param, bindings, v_source, v_file, v_encoded, v_clone, v_release, v_h, _cont, _err_cont));
        let _tmp$13;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$13 = _ok._0;
        } else {
          const _err$2 = _bind$6;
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
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$13 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$14 = _tmp$13;
    if (_tmp$14.$tag === 1) {
      const _Some = _tmp$14;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS856(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS7878State__9(_payload, bindings, v_source, v_file, v_encoded, v_clone, v_release, v_h, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_p$27, _p$28]);
  const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$29 = "adoption is single-flight and cannot overwrite Close, Cancel, navigation or newer edits during catalog refresh";
  const _p$30 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _p$31 = "close";
    const _p$32 = "cancel";
    const _p$33 = "new";
    const _p$34 = "edit";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$31, _p$32, _p$33, _p$34]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    return _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS857(_cont, new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS9699_2afor__1(0, bindings, v_agent, v_response, v_setup, v_review, _bind$4, _bind$5, _err_cont));
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [_p$29, _p$30]);
  const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$31 = "repeated file import makes independent drafts, identity collisions and storage failures never replace saved creators";
  const _p$32 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_setup.val, []);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_adopt.val, [v_h]);
    let _tmp$14;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$14 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$14, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS858(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS10608State__4(_cont_param, bindings, v_source, v_file, v_encoded, v_setup, v_adopt, v_clone, v_h, _cont, _err_cont));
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
    let _tmp$15;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$15 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$16 = _tmp$15;
    if (_tmp$16.$tag === 1) {
      const _Some = _tmp$16;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS858(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS10608State__4(_payload, bindings, v_source, v_file, v_encoded, v_setup, v_adopt, v_clone, v_h, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [_p$31, _p$32]);
  const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$33 = "local download produces only an application/json Blob and releases its object URL even on a blocked click";
  const _p$34 = () => {
    const v_options = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _tmp$15 = { _0: "content", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_encoded.val, [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_source.val, [])]) };
    const _p$35 = "creator.json";
    const v_packet = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$15, { _0: "filename", _1: _p$35 }], 2));
    const v_blobs = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const v_urls = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const v_timers = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const v_clicks = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const object_15972 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _p$36 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_clicks, "push", [_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(object_15972, "href"), _M0FP36vectie14moondesk_2dweb6bridge3get(object_15972, "download")])]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_15972, "click", _p$36);
    const _p$37 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_15972, "removed", true);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_15972, "remove", _p$37);
    const _p$38 = (v_node) => {
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [v_node, object_15972]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$16 = { _0: "body", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "append", _1: _p$38 }], 1)) };
    const _p$39 = (v_tag) => {
      const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$40 = "a";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "equal", [v_tag, _p$40]);
      return object_15972;
    };
    const _tmp$17 = { _0: "document", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$16, { _0: "createElement", _1: _p$39 }], 2)) };
    const _tmp$18 = { _0: "Blob", _1: _M0FP36vectie14moondesk_2dweb6bridge7factory((arguments$$) => {
      const instance_16219 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "create", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "prototype")]);
      const _p$40 = (v_parts, v_options$2) => {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_blobs, "push", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "parts", _1: v_parts }, { _0: "options", _1: v_options$2 }], 2))]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_p$40, arguments$$);
      return instance_16219;
    }, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__) };
    const _p$40 = () => {
      const _p$41 = "blob:local-only";
      return _p$41;
    };
    const _tmp$19 = { _0: "createObjectURL", _1: _p$40 };
    const _p$41 = (v_url) => {
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_urls, "push", [v_url]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$20 = { _0: "URL", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$19, { _0: "revokeObjectURL", _1: _p$41 }], 2)) };
    const _p$42 = (v_fn) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_timers, "push", [v_fn]);
    v_options.val = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$17, _tmp$18, _tmp$20, { _0: "later", _1: _p$42 }], 4));
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "downloadCreator"), [v_packet, v_options.val]);
    const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$43 = "blob:local-only";
    const _p$44 = "creator.json";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$21, "deepEqual", [v_clicks, _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge4list([_p$43, _p$44])])]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(object_15972, "removed"), true]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_blobs, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "parts"), _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_packet, "content")])]);
    const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_blobs, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "options"), "type");
    const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$45 = "application\\/json";
    const _p$46 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$22, "match", [_tmp$23, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$24, [_p$45, _p$46])]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge4call(v_timers, "shift", []), []);
    const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$47 = "blob:local-only";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$25, "deepEqual", [v_urls, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$47])]);
    const _p$48 = () => {
      const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$49 = "Blocked download";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$26, [_p$49]));
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_15972, "click", _p$48);
    const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$49 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "downloadCreator"), [v_packet, v_options.val]);
    const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$50 = "Blocked download";
    const _p$51 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$26, "throws", [_p$49, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$27, [_p$50, _p$51])]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge4call(v_timers, "shift", []), []);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_urls, "length"), 2]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$14, [_p$33, _p$34]);
  const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$35 = "import never adopts the exported source ID even when it is unused in the destination";
  const _p$36 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$16 = v_setup.val;
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const _p$37 = () => {
      const _p$38 = "source";
      return _p$38;
    };
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$16, [_tmp$17, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _p$37 }], 1))]);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_adopt.val, [v_h]);
    let _tmp$18;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$18 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$18, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS859(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS11438State__0(_cont_param, bindings, v_h));
        let _tmp$19;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$19 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$20 = _tmp$19;
        if (_tmp$20.$tag === 1) {
          const _Some = _tmp$20;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$19;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$19 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$20 = _tmp$19;
    if (_tmp$20.$tag === 1) {
      const _Some = _tmp$20;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS859(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS11438State__0(_payload, bindings, v_h));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$15, [_p$35, _p$36]);
  const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$37 = "catalog interruption retains review for explicit retry; prepared work blocks importing and export failure is honest";
  const _p$38 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_created = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_offline = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
    const _tmp$17 = v_setup.val;
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const _p$39 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_offline.val)) {
        const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$40 = "Catalog disconnected";
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$19, [_p$40]);
        let _tmp$20;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$20 = _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$20);
        let _tmp$21;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$21 = _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$21));
      }
      const _tmp$19 = v_response.val;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_agent.val, []);
      let _tmp$20;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$20 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$19, [_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$20])]);
      let _tmp$21;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$21 = _ok._0;
      } else {
        return _bind$4;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$21));
    });
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$17, [_tmp$18, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fetch", _1: _p$39 }], 1))]);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "open", []);
    let _tmp$19;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$19 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$19, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS860(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS11598State__5(_cont_param, bindings, v_source, v_file, v_encoded, v_clone, v_created, v_offline, v_h, _cont, _err_cont));
        let _tmp$20;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$20 = _ok._0;
        } else {
          const _err$2 = _bind$6;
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
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$20 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$21 = _tmp$20;
    if (_tmp$21.$tag === 1) {
      const _Some = _tmp$21;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS860(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS11598State__5(_payload, bindings, v_source, v_file, v_encoded, v_clone, v_created, v_offline, v_h, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$16, [_p$37, _p$38]);
  const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$39 = "other-window saves still block saving a portable creator and leave both versions recoverable";
  const _p$40 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_setup.val, []);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_adopt.val, [v_h]);
    let _tmp$18;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$18 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$18, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS861(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS12788State__1(_cont_param, bindings, v_source, v_clone, v_book, v_h, _cont, _err_cont));
        let _tmp$19;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$19 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$20 = _tmp$19;
        if (_tmp$20.$tag === 1) {
          const _Some = _tmp$20;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$19;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$19 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$20 = _tmp$19;
    if (_tmp$20.$tag === 1) {
      const _Some = _tmp$20;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS861(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS12788State__1(_payload, bindings, v_source, v_clone, v_book, v_h, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$17, [_p$39, _p$40]);
  const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$41 = "a local variant of an imported creator records its immediate local source without relabeling it as foreign lineage";
  const _p$42 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_setup.val, []);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_adopt.val, [v_h]);
    let _tmp$19;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$19 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$19, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS13118State__0(_cont_param, bindings, v_clone, v_h));
        let _tmp$20;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$20 = _ok._0;
        } else {
          const _err$2 = _bind$6;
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
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$20 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$21 = _tmp$20;
    if (_tmp$21.$tag === 1) {
      const _Some = _tmp$21;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS13118State__0(_payload, bindings, v_clone, v_h));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$18, [_p$41, _p$42]);
  const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$43 = "initial catalog loading cannot race an import adoption or read a file before the builder is ready";
  const _p$44 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_release = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_read = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
    const _tmp$20 = v_setup.val;
    const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const _p$45 = () => {
      const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
      const _p$46 = (v_resolve) => {
        v_release.val = v_resolve;
        v_release.val;
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$22, [_p$46]);
    };
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$20, [_tmp$21, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fetch", _1: _p$45 }], 1))]);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "open", []);
    let v_opening;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      v_opening = _ok._0;
    } else {
      return _bind$4;
    }
    const _arg = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c");
    const _tmp$23 = { _0: "size", _1: 1 };
    const _p$46 = () => {
      v_read.val = true;
      v_read.val;
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$22, "importCreatorFile", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$23, { _0: "arrayBuffer", _1: _p$46 }], 2))]);
    let _tmp$24;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$24 = _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$24, (_cont_param) => {
      let _err;
      _L: {
        const _bind$7 = _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS863(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS13288State__1(_cont_param, bindings, v_agent, v_response, v_release, v_read, v_h, v_opening, _cont, _err_cont, _arg));
        let _tmp$25;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$25 = _ok._0;
        } else {
          const _err$2 = _bind$7;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$26 = _tmp$25;
        if (_tmp$26.$tag === 1) {
          const _Some = _tmp$26;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$25;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$25 = _ok._0;
    } else {
      return _bind$6;
    }
    const _tmp$26 = _tmp$25;
    if (_tmp$26.$tag === 1) {
      const _Some = _tmp$26;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initializeN16_2aasync__driverS863(new _M0DTP36vectie14moondesk_2dweb31specialist__portable__test__mjs73_24vectie_2fmoondesk_2dweb_2fspecialist__portable__test__mjs_2einitializeL5StateS13288State__1(_payload, bindings, v_agent, v_response, v_release, v_read, v_h, v_opening, _cont, _err_cont, _arg));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$19, [_p$43, _p$44]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moondesk_2dweb31specialist__portable__test__mjs10initialize({"test": deskImport0["default"], "assert": deskImport1["default"], "createSpecialistController": deskImport2["createSpecialistController"], "specialistBrief": deskImport2["specialistBrief"], "specialistStorageKeyFor": deskImport2["specialistStorageKeyFor"], "portableByteLimit": deskImport3["portableByteLimit"], "portableContract": deskImport3["portableContract"], "downloadCreator": deskImport3["downloadCreator"]});
